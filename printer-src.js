// Dibundel oleh esbuild saat Build APK (printer langsung) menjadi www/printer.js
import { CapacitorThermalPrinter } from 'capacitor-thermal-printer';

let hooked = false;
let handler = null;

window.KPPrinter = {
  scan(cb) {
    handler = cb;
    if (!hooked) {
      hooked = true;
      CapacitorThermalPrinter.addListener('discoverDevices', (devices) => {
        if (handler) handler(devices);
      });
    }
    return CapacitorThermalPrinter.startScan();
  },
  connect(address) {
    return CapacitorThermalPrinter.connect({ address });
  },
  begin() {
    return CapacitorThermalPrinter.begin();
  },
};
