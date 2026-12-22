export type LabResourceGroup = {
  topic: string;
  files: { name: string; url: string }[];
};

export const labResources: LabResourceGroup[] = [
  {
    topic: "Access control lists",
    files: [
      { name: "Packet Tracer file (PKT)", url: "/labs/networking/ACL/acl.pkt" },
      { name: "Topology image (PNG)", url: "/labs/networking/ACL/acl.png" },
    ],
  },
  {
    topic: "EIGRP routing",
    files: [
      {
        name: "Packet Tracer file (PKT)",
        url: "/labs/networking/EIGRP/eigrp.pkt",
      },
      { name: "Topology image (PNG)", url: "/labs/networking/EIGRP/eigrp.png" },
    ],
  },
  {
    topic: "Frame Relay",
    files: [
      {
        name: "Packet Tracer cloud - Packet Tracer file (PKT)",
        url: "/labs/networking/Frame%20Relay/Frame_Relay_using_PT-Cloud.pkt",
      },
      {
        name: "Packet Tracer cloud - Topology image (PNG)",
        url: "/labs/networking/Frame%20Relay/Frame_Relay_using_PT-Cloud.png",
      },
    ],
  },
  {
    topic: "Hot Standby Router Protocol",
    files: [
      {
        name: "Packet Tracer file (PKT)",
        url: "/labs/networking/HSRP/HSRP.pkt",
      },
      { name: "Topology image (PNG)", url: "/labs/networking/HSRP/HSRP.png" },
    ],
  },
  {
    topic: "Inter-VLAN routing",
    files: [
      {
        name: "DHCP - Packet Tracer file (PKT)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_DHCP.pkt",
      },
      {
        name: "DHCP - Topology image (PNG)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_DHCP.png",
      },
      {
        name: "Multilayer switch - Packet Tracer file (PKT)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_multilayer_switch.pkt",
      },
      {
        name: "Multilayer switch - Topology image (PNG)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_multilayer_switch.png",
      },
      {
        name: "Routed port - Packet Tracer file (PKT)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_routed_port.pkt",
      },
      {
        name: "Routed port - Topology image (PNG)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_routed_port.png",
      },
      {
        name: "Router - Packet Tracer file (PKT)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_router.pkt",
      },
      {
        name: "Router - Topology image (PNG)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_router.png",
      },
      {
        name: "DHCP server - Packet Tracer file (PKT)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_server_DHCP.pkt",
      },
      {
        name: "DHCP server - Topology image (PNG)",
        url: "/labs/networking/Inter%20VLAN/Inter_VLAN_using_server_DHCP.png",
      },
    ],
  },
  {
    topic: "IPv6 addressing and routing",
    files: [
      {
        name: "IPv6 addressing - Packet Tracer file (PKT)",
        url: "/labs/networking/IPv6/ipv6.pkt",
      },
      {
        name: "IPv6 addressing - Topology image (PNG)",
        url: "/labs/networking/IPv6/ipv6.png",
      },
      {
        name: "IPv6 EIGRP - Packet Tracer file (PKT)",
        url: "/labs/networking/IPv6/ipv6_eigrp.pkt",
      },
      {
        name: "IPv6 EIGRP - Topology image (PNG)",
        url: "/labs/networking/IPv6/ipv6_eigrp.png",
      },
      {
        name: "IPv6 OSPF - Packet Tracer file (PKT)",
        url: "/labs/networking/IPv6/ipv6_ospf.pkt",
      },
      {
        name: "IPv6 OSPF - Topology image (PNG)",
        url: "/labs/networking/IPv6/ipv6_ospf.png",
      },
    ],
  },
  {
    topic: "Link Aggregation Control Protocol",
    files: [
      {
        name: "Packet Tracer file (PKT)",
        url: "/labs/networking/LACP/LACP.pkt",
      },
      { name: "Topology image (PNG)", url: "/labs/networking/LACP/LACP.png" },
    ],
  },
  {
    topic: "Network address translation",
    files: [
      {
        name: "Dynamic NAT - Packet Tracer file (PKT)",
        url: "/labs/networking/NAT/dynamic_nat.pkt",
      },
      {
        name: "Dynamic NAT - Topology image (PNG)",
        url: "/labs/networking/NAT/dynamic_nat.png",
      },
      {
        name: "Static NAT - Packet Tracer file (PKT)",
        url: "/labs/networking/NAT/static_nat.pkt",
      },
      {
        name: "Static NAT - Topology image (PNG)",
        url: "/labs/networking/NAT/static_nat.png",
      },
    ],
  },
  {
    topic: "OSI and TCP/IP packet flow",
    files: [
      {
        name: "Packet Tracer file (PKT)",
        url: "/labs/networking/OSI%20vs%20TCP/osi_vs_tcp.pkt",
      },
      {
        name: "Topology image (PNG)",
        url: "/labs/networking/OSI%20vs%20TCP/osi_vs_tcp_network_structure.png",
      },
    ],
  },
  {
    topic: "Per-VLAN spanning tree",
    files: [
      {
        name: "Packet Tracer file (PKT)",
        url: "/labs/networking/PerVST/PerVST.pkt",
      },
      {
        name: "Topology image (PNG)",
        url: "/labs/networking/PerVST/PerVST.png",
      },
    ],
  },
  {
    topic: "Port address translation",
    files: [
      { name: "Packet Tracer file (PKT)", url: "/labs/networking/PAT/pat.pkt" },
      { name: "Topology image (PNG)", url: "/labs/networking/PAT/pat.png" },
    ],
  },
  {
    topic: "Port Aggregation Protocol",
    files: [
      {
        name: "Packet Tracer file (PKT)",
        url: "/labs/networking/PAgP/PAgP.pkt",
      },
      { name: "Topology image (PNG)", url: "/labs/networking/PAgP/PAgP.png" },
    ],
  },
  {
    topic: "RIP version 2",
    files: [
      {
        name: "Packet Tracer file (PKT)",
        url: "/labs/networking/RIPv2/RIPv2.pkt",
      },
      { name: "Topology image (PNG)", url: "/labs/networking/RIPv2/RIPv2.png" },
    ],
  },
  {
    topic: "Routing protocol redistribution",
    files: [
      {
        name: "EIGRP 100 and 200 - Packet Tracer file (PKT)",
        url: "/labs/networking/Redistribution/resistribute_eigrp-100_eigrp-200.pkt",
      },
      {
        name: "EIGRP 100 and 200 - Topology image (PNG)",
        url: "/labs/networking/Redistribution/resistribute_eigrp-100_eigrp-200.png",
      },
    ],
  },
  {
    topic: "VLAN configuration",
    files: [
      {
        name: "VLAN lab 1 - Packet Tracer file (PKT)",
        url: "/labs/networking/VLAN/VLAN-1.pkt",
      },
      {
        name: "VLAN lab 1 - Topology image (PNG)",
        url: "/labs/networking/VLAN/VLAN-1.png",
      },
      {
        name: "VLAN lab 2 - Packet Tracer file (PKT)",
        url: "/labs/networking/VLAN/VLAN-2.pkt",
      },
      {
        name: "VLAN lab 2 - Topology image (PNG)",
        url: "/labs/networking/VLAN/VLAN-2.png",
      },
    ],
  },
  {
    topic: "VLAN Trunking Protocol",
    files: [
      { name: "Packet Tracer file (PKT)", url: "/labs/networking/VTP/VTP.pkt" },
    ],
  },
  {
    topic: "Voice over IP",
    files: [
      { name: "Lab document (PDF)", url: "/labs/networking/VOIP/VOIP.pdf" },
    ],
  },
  {
    topic: "Wide area networking",
    files: [
      {
        name: "CHAP - Packet Tracer file (PKT)",
        url: "/labs/networking/WAN/CHAP.pkt",
      },
      {
        name: "CHAP - Topology image (PNG)",
        url: "/labs/networking/WAN/CHAP.png",
      },
      {
        name: "PPP - Packet Tracer file (PKT)",
        url: "/labs/networking/WAN/PPP.pkt",
      },
      {
        name: "PPP - Topology image (PNG)",
        url: "/labs/networking/WAN/PPP.png",
      },
      { name: "Lab document (PDF)", url: "/labs/networking/WAN/WAN.pdf" },
    ],
  },
];
