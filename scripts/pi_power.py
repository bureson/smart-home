"""Read Raspberry Pi 5 power readings for Home Assistant command_line sensors.

Usage: python3 /config/pi_power.py ext5v | power | throttled

Asks the Pi firmware the same read-only questions as `vcgencmd pmic_read_adc`
and `vcgencmd get_throttled`, through /dev/vcio.
  ext5v      supply voltage at the USB-C input, in volts
  power      sum of voltage x current over the board's measured rails, in watts
             (an approximation: USB devices and the fan are not included)
  throttled  firmware flags as hex; 0x0 is healthy. Bit 0 = undervoltage now,
             bit 16 = undervoltage has occurred since boot.
"""
import array
import fcntl
import os
import re
import struct
import sys


def gencmd(cmd):
    size = 1024
    words = [0, 0, 0x00030080, size, 0, 0]
    data = cmd.encode() + b"\0"
    data += b"\0" * (size - len(data))
    words += list(struct.unpack("<%dI" % (size // 4), data))
    words.append(0)
    words[0] = len(words) * 4
    buf = array.array("I", words)
    fd = os.open("/dev/vcio", os.O_RDONLY)
    try:
        fcntl.ioctl(fd, 0xC0086400, buf, True)
    finally:
        os.close(fd)
    return buf.tobytes()[24:24 + size].split(b"\0", 1)[0].decode(errors="replace")


def adc():
    amps, volts = {}, {}
    for name, kind, value in re.findall(r"(\S+)_([AV]) \w+\(\d+\)=([\d.]+)", gencmd("pmic_read_adc")):
        (amps if kind == "A" else volts)[name] = float(value)
    return amps, volts


what = sys.argv[1] if len(sys.argv) > 1 else "ext5v"
if what == "throttled":
    print(gencmd("get_throttled").split("=", 1)[1].strip())
else:
    amps, volts = adc()
    if what == "ext5v":
        print("%.2f" % volts["EXT5V"])
    elif what == "power":
        print("%.2f" % sum(amps[k] * volts[k] for k in amps if k in volts))
    else:
        sys.exit("unknown reading: " + what)
