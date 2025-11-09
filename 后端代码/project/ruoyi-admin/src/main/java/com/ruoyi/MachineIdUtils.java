package com.ruoyi;

import java.net.InetAddress;
import java.net.NetworkInterface;
import java.net.SocketException;
import java.net.UnknownHostException;
import java.util.Enumeration;

public class MachineIdUtils {
    public static long getMachineIdFromMacAddress() {
        try {
            InetAddress address = InetAddress.getLocalHost();
            NetworkInterface networkInterface = NetworkInterface.getByInetAddress(address);
            if (networkInterface == null) {
                Enumeration<NetworkInterface> networkInterfaces = NetworkInterface.getNetworkInterfaces();
                while (networkInterfaces.hasMoreElements()) {
                    NetworkInterface ni = networkInterfaces.nextElement();
                    if (!ni.isLoopback()) {
                        networkInterface = ni;
                        break;
                    }
                }
            }
            if (networkInterface!= null) {
                byte[] mac = networkInterface.getHardwareAddress();
                if (mac!= null) {
                    long machineId = 0;
                    for (int i = 0; i < Math.min(6, mac.length); i++) {
                        machineId = (machineId << 8) | (mac[i] & 0xFF);
                    }
                    return machineId & 0x3FF;
                }
            }
        } catch (UnknownHostException | SocketException e) {
            e.printStackTrace();
        }
        return 0;
    }


}