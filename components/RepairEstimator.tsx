"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteData";
import {
  Laptop,
  Monitor,
  Smartphone,
  Printer,
  Wifi,
  Clock,
  ShieldCheck,
  Tag,
  MessageSquare,
  PhoneCall,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Info
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export type DeviceType = "laptop" | "desktop" | "smartphone" | "printer" | "network";

export interface IssueOption {
  id: string;
  nameEn: string;
  nameBn: string;
  turnaroundEn: string;
  turnaroundBn: string;
  warrantyEn: string;
  warrantyBn: string;
  estCostEn: string;
  estCostBn: string;
  tipEn: string;
  tipBn: string;
}

export interface DeviceData {
  id: DeviceType;
  titleEn: string;
  titleBn: string;
  icon: React.ComponentType<{ className?: string }>;
  issues: IssueOption[];
}

export const repairCatalog: Record<DeviceType, DeviceData> = {
  laptop: {
    id: "laptop",
    titleEn: "Laptop & Notebook",
    titleBn: "ল্যাপটপ ও নোটবুক",
    icon: Laptop,
    issues: [
      {
        id: "screen",
        nameEn: "Broken Display / LCD Flickering / Black Screen",
        nameBn: "ডিসপ্লে ফাটা / স্ক্রিন ফ্লিকারিং / নো ডিসপ্লে",
        turnaroundEn: "2 – 4 Hours (Same Day)",
        turnaroundBn: "২ – ৪ ঘণ্টা (সেম ডে)",
        warrantyEn: "90-Day Replacement Warranty",
        warrantyBn: "৯০ দিনের রিপ্লেসমেন্ট ওয়ারেন্টি",
        estCostEn: "৳3,500 – ৳8,500 (Depends on panel model)",
        estCostBn: "৳৩,৫০০ – ৳৮,৫০০ (মডেল অনুযায়ী)",
        tipEn: "Authentic IPS & FHD panels installed with zero dead-pixel check before handover.",
        tipBn: "অরিজিনাল আইপিএস প্যানেল ও হ্যান্ডওভারের পূর্বে ডেড-পিক্সেল যাচাই করা হয়।"
      },
      {
        id: "motherboard",
        nameEn: "Motherboard Short Circuit / No Power",
        nameBn: "মাদারবোর্ড শর্ট সার্কিট / পাওয়ার আসে না",
        turnaroundEn: "24 – 48 Hours",
        turnaroundBn: "২৪ – ৪৮ ঘণ্টা",
        warrantyEn: "30-Day Chip-Level Service Warranty",
        warrantyBn: "৩০ দিনের চিপ-লেভেল সার্ভিস ওয়ারেন্টি",
        estCostEn: "৳1,500 – ৳4,500",
        estCostBn: "৳১,৫০০ – ৳৪,৫০০",
        tipEn: "Repaired on ESD-safe workstations using precision thermal cameras and micro-soldering.",
        tipBn: "ইএসডি-সেফ ওয়ার্কস্টেশনে মাইক্রো-সোল্ডারিং ও থার্মাল ডায়াগনস্টিক দ্বারা সমাধান করা হয়।"
      },
      {
        id: "battery",
        nameEn: "Battery Draining Fast / Swollen Battery",
        nameBn: "ব্যাটারি দ্রুত শেষ হওয়া / ফুলে যাওয়া",
        turnaroundEn: "1 – 2 Hours",
        turnaroundBn: "১ – ২ ঘণ্টা",
        warrantyEn: "6-Month Brand Warranty",
        warrantyBn: "৬ মাসের ব্র্যান্ড ওয়ারেন্টি",
        estCostEn: "৳2,200 – ৳4,200",
        estCostBn: "৳২,২০০ – ৳৪,২০০",
        tipEn: "Grade-A certified replacement cells with safety cutoff circuitry.",
        tipBn: "গ্রেড-এ সার্টিফাইড ব্যাটারি সেল যা ল্যাপটপ নিরাপদ রাখে।"
      },
      {
        id: "hinge",
        nameEn: "Broken Body Hinge / Casing Crack Fabrication",
        nameBn: "বডি কবজা বা হিঞ্জ ভাঙা / কেসিং মেরামত",
        turnaroundEn: "24 Hours",
        turnaroundBn: "২৪ ঘণ্টা",
        warrantyEn: "60-Day Structural Assurance",
        warrantyBn: "৬০ দিনের স্ট্রাকচারাল নিশ্চয়তা",
        estCostEn: "৳1,200 – ৳2,800",
        estCostBn: "৳১,২০০ – ৳২,৮০০",
        tipEn: "High-tensile chemical fabrication that preserves the original look without replacing chassis.",
        tipBn: "পুরো কেসিং না বদলে মজবুত কেমিক্যাল ফ্যাব্রিকেশন দ্বারা দীর্ঘস্থায়ী মেরামত।"
      },
      {
        id: "thermal",
        nameEn: "Overheating / Loud Fan Noise / Thermal Servicing",
        nameBn: "অতিরিক্ত গরম হওয়া / ফ্যানের বিকট শব্দ / থার্মাল পেস্ট",
        turnaroundEn: "1 – 2 Hours",
        turnaroundBn: "১ – ২ ঘণ্টা",
        warrantyEn: "30-Day Cooling Performance Assurance",
        warrantyBn: "৩০ দিনের কুলিং পারফরম্যান্স নিশ্চয়তা",
        estCostEn: "৳800 – ৳1,500",
        estCostBn: "৳৮০০ – ৳১,৫০০",
        tipEn: "Deep internal heatsink cleaning and premium Arctic Silver / Kryonaut thermal repasting.",
        tipBn: "হিটসিঙ্ক সম্পূর্ণ পরিষ্কার ও প্রিমিয়াম থার্মাল পেস্ট প্রয়োগ।"
      }
    ]
  },
  desktop: {
    id: "desktop",
    titleEn: "Desktop PC & Workstation",
    titleBn: "ডেস্কটপ পিসি ও ওয়ার্কস্টেশন",
    icon: Monitor,
    issues: [
      {
        id: "power-supply",
        nameEn: "PC Will Not Power On / Bad Power Supply",
        nameBn: "পিসিতে পাওয়ার আসে না / পাওয়ার সাপ্লাই সমস্যা",
        turnaroundEn: "2 – 4 Hours",
        turnaroundBn: "২ – ৪ ঘণ্টা",
        warrantyEn: "1-Year to 3-Year Brand Warranty on Parts",
        warrantyBn: "যন্ত্রাংশে ১ থেকে ৩ বছর ব্র্যান্ড ওয়ারেন্টি",
        estCostEn: "৳1,200 – ৳3,800",
        estCostBn: "৳১,২০০ – ৳৩,৮০০",
        tipEn: "We diagnose 12V rail stability and shorted capacitor rails before replacing PSUs.",
        tipBn: "ভোল্টেজ ও শর্ট-সার্কিট নির্ভুল ডায়াগনসিস করে উপযুক্ত সমাধান।"
      },
      {
        id: "ssd-upgrade",
        nameEn: "Supercharge Slow PC (HDD to NVMe/SATA SSD)",
        nameBn: "ধীরগতির পিসি ফাস্ট করা (এসএসডি আপগ্রেড ও উইন্ডোজ)",
        turnaroundEn: "1 – 3 Hours",
        turnaroundBn: "১ – ৩ ঘণ্টা",
        warrantyEn: "3-Year Official SSD Manufacturer Warranty",
        warrantyBn: "৩ বছরের অফিসিয়াল এসএসডি ওয়ারেন্টি",
        estCostEn: "৳2,200 – ৳5,500",
        estCostBn: "৳২,২০০ – ৳৫,৫০০",
        tipEn: "Full 100% clone or fresh Windows 11 installation with zero data loss from old disk.",
        tipBn: "পুরোনো ডিস্কের কোনো ফাইল না হারিয়ে সম্পূর্ণ ডাটা ক্লোন বা ফ্রেশ সেটআপ।"
      },
      {
        id: "bsod",
        nameEn: "Blue Screen of Death (BSOD) / Frequent Freezing",
        nameBn: "ব্লু স্ক্রিন (BSOD) এরর / ঘন ঘন হ্যাং করা",
        turnaroundEn: "2 – 4 Hours",
        turnaroundBn: "২ – ৪ ঘণ্টা",
        warrantyEn: "30-Day Software Stability Warranty",
        warrantyBn: "৩০ দিনের স্টেবিলিটি ওয়ারেন্টি",
        estCostEn: "৳600 – ৳1,500",
        estCostBn: "৳৬০০ – ৳১,৫০০",
        tipEn: "MemTest86 RAM stress test and driver conflict isolation to ensure zero crashes.",
        tipBn: "মেমোরি স্ট্রেস টেস্ট ও কার্নেল ড্রাইভার কনফ্লিক্ট যাচাই।"
      },
      {
        id: "custom-build",
        nameEn: "Custom PC Assembly & Cable Management",
        nameBn: "কাস্টম পিসি বিল্ড ও ক্যাবল ম্যানেজমেন্ট",
        turnaroundEn: "Same-Day (2 – 3 Hours)",
        turnaroundBn: "একই দিনে (২ – ৩ ঘণ্টা)",
        warrantyEn: "Lifetime Build Assembly Support",
        warrantyBn: "লাইফটাইম অ্যাসেম্বলি সাপোর্ট",
        estCostEn: "৳1,000 – ৳2,000",
        estCostBn: "৳১,০০০ – ৳২,০০০",
        tipEn: "Optimum airflow path, hidden routing, and bios XMP / EXPO tuning included.",
        tipBn: "এয়ারফ্লো ঠিক রেখে নিখুঁত ওয়্যারিং ও বায়োস টিউনিং।"
      }
    ]
  },
  smartphone: {
    id: "smartphone",
    titleEn: "Smartphone & Tablet",
    titleBn: "স্মার্টফোন ও ট্যাবলেট",
    icon: Smartphone,
    issues: [
      {
        id: "phone-screen",
        nameEn: "Cracked Glass / Broken AMOLED / Touch Digitizer",
        nameBn: "টাচ ডিসপ্লে ফাটা / কালার নষ্ট / টাচ কাজ না করা",
        turnaroundEn: "2 – 4 Hours",
        turnaroundBn: "২ – ৪ ঘণ্টা",
        warrantyEn: "Original Touch Warranty Guarantee",
        warrantyBn: "অরিজিনাল টাচ ওয়ারেন্টি নিশ্চয়তা",
        estCostEn: "৳1,800 – ৳9,500 (Varies by OLED/LCD)",
        estCostBn: "৳১,৮০০ – ৳৯,৫০০ (মডেল ভেদে)",
        tipEn: "True Tone and fingerprint sensor recalibration supported where applicable.",
        tipBn: "ফিঙ্গারপ্রিন্ট সেন্সর ও ডিসপ্লে কালার প্রিসিশন অক্ষুণ্ণ রাখা হয়।"
      },
      {
        id: "phone-battery",
        nameEn: "Battery Fast Drain / Battery Health Low",
        nameBn: "দ্রুত চার্জ শেষ / হেলথ কমে যাওয়া",
        turnaroundEn: "1 – 2 Hours",
        turnaroundBn: "১ – ২ ঘণ্টা",
        warrantyEn: "6-Month Direct Replacement Warranty",
        warrantyBn: "৬ মাসের ডিরেক্ট রিপ্লেসমেন্ট ওয়ারেন্টি",
        estCostEn: "৳1,200 – ৳3,000",
        estCostBn: "৳১,২০০ – ৳৩,০০০",
        tipEn: "Zero-cycle high density batteries with OEM charging protection circuits.",
        tipBn: "জিরো-সাইকেল ব্যাটারি যা ফোনের দীর্ঘস্থায়ী ব্যাকআপ নিশ্চিত করে।"
      },
      {
        id: "charging-port",
        nameEn: "Type-C / Lightning Port Loose or Not Charging",
        nameBn: "টাইপ-সি / চার্জিং পোর্ট লুজ বা চার্জ না হওয়া",
        turnaroundEn: "1 – 2 Hours",
        turnaroundBn: "১ – ২ ঘণ্টা",
        warrantyEn: "30-Day Charging Port Warranty",
        warrantyBn: "৩০ দিনের পোর্ট ওয়ারেন্টি",
        estCostEn: "৳600 – ৳1,500",
        estCostBn: "৳৬০০ – ৳১,৫০০",
        tipEn: "Sub-board or precision IC mic-soldering depending on phone architecture.",
        tipBn: "প্রয়োজনে চার্জিং আইসি বা সাব-বোর্ড পরিবর্তন করা হয়।"
      },
      {
        id: "water-damage",
        nameEn: "Water / Liquid Damage Deep Diagnostics",
        nameBn: "পানিতে পড়া বা তরল প্রবেশের জরুরি চিকিৎসা",
        turnaroundEn: "24 – 48 Hours",
        turnaroundBn: "২৪ – ৪৮ ঘণ্টা",
        warrantyEn: "Inspection & Survival Assurance",
        warrantyBn: "বোর্ড ক্লিনজিং ও সার্ভাইভাল নিশ্চয়তা",
        estCostEn: "৳1,000 – ৳2,800",
        estCostBn: "৳১,০০০ – ৳২,৮০০",
        tipEn: "Ultrasonic board bath and anti-corrosion chemical wash to restore circuits.",
        tipBn: "আল্ট্রাসনিক বাথ ও অ্যান্টি-করোশন ট্রিটমেন্ট দিয়ে মরিচা দূর করা হয়।"
      }
    ]
  },
  printer: {
    id: "printer",
    titleEn: "Printer & Scanner",
    titleBn: "প্রিন্টার ও স্ক্যানার",
    icon: Printer,
    issues: [
      {
        id: "printhead",
        nameEn: "Ink-Tank Printhead Clogged / Missing Colors",
        nameBn: "ইঙ্কট্যাংক হেড জ্যাম / কালার মিসিং বা দাগ আসা",
        turnaroundEn: "Same-Day to 24 Hours",
        turnaroundBn: "একই দিন বা ২৪ ঘণ্টা",
        warrantyEn: "30-Day Print Quality Guarantee",
        warrantyBn: "৩০ দিনের প্রিন্ট কোয়ালিটি নিশ্চয়তা",
        estCostEn: "৳800 – ৳2,200",
        estCostBn: "৳৮০০ – ৳২,২০০",
        tipEn: "Chemical ultrasonic nozzle flushing without damaging delicate piezo crystals.",
        tipBn: "নজল অক্ষত রেখে কেমিক্যাল ফ্লাশিং দ্বারা ক্রিস্টাল ক্লিয়ার প্রিন্ট।"
      },
      {
        id: "paper-jam",
        nameEn: "Frequent Paper Jam / Roller Slipping / Pickup Failure",
        nameBn: "কাগজ আটকে যাওয়া / রোলার স্লিপ করা",
        turnaroundEn: "2 – 4 Hours",
        turnaroundBn: "২ – ৪ ঘণ্টা",
        warrantyEn: "30-Day Mechanical Smoothness Warranty",
        warrantyBn: "৩০ দিনের মেকানিক্যাল নিশ্চয়তা",
        estCostEn: "৳700 – ৳1,500",
        estCostBn: "৳৭০০ – ৳১,৫০০",
        tipEn: "Pickup roller cleaning or replacement with heavy-duty rubber gears.",
        tipBn: "অরিজিনাল রাবার রোলার প্রতিস্থাপন যাতে পেপার ফিড মসৃণ হয়।"
      },
      {
        id: "laser-toner",
        nameEn: "Laser Toner Refill / Drum & Magnet Blade Service",
        nameBn: "লেজার টোনার রিফিল / ড্রাম ও ব্লেড সার্ভিসিং",
        turnaroundEn: "1 – 2 Hours",
        turnaroundBn: "১ – ২ ঘণ্টা",
        warrantyEn: "Deep Black High-Yield Page Warranty",
        warrantyBn: "গাঢ় কালো ও দীর্ঘস্থায়ী প্রিন্ট নিশ্চয়তা",
        estCostEn: "৳600 – ৳1,800",
        estCostBn: "৳৬০০ – ৳১,৮০০",
        tipEn: "High-density micro-toner powder that prevents toner leakage and background grey haze.",
        tipBn: "হাই-ডেনসিটি পাউডার ব্যবহার যা কার্ট্রিজ ও প্রিন্টারকে সুরক্ষিত রাখে।"
      },
      {
        id: "wifi-printer",
        nameEn: "Office Wi-Fi Network Printer Sharing Setup",
        nameBn: "অফিস নেটওয়ার্ক প্রিন্টার শেয়ারিং ও ইনস্টলেশন",
        turnaroundEn: "1 – 2 Hours",
        turnaroundBn: "১ – ২ ঘণ্টা",
        warrantyEn: "Zero-Config Network Access Guarantee",
        warrantyBn: "নেটওয়ার্ক কানেক্টিভিটি নিশ্চয়তা",
        estCostEn: "৳800 – ৳1,500",
        estCostBn: "৳৮০০ – ৳১,৫০০",
        tipEn: "Static IP assignment and universal driver installation for all staff PCs.",
        tipBn: "স্ট্যাটিক আইপি কনফিগার করে সকল ডিভাইসে ওয়ান-ক্লিক প্রিন্ট সুবিধা।"
      }
    ]
  },
  network: {
    id: "network",
    titleEn: "Network & Server",
    titleBn: "নেটওয়ার্ক ও সার্ভার",
    icon: Wifi,
    issues: [
      {
        id: "wifi-deadzones",
        nameEn: "Wi-Fi Dead Zones & Slow Speed in Office / Home",
        nameBn: "ওয়াইফাই কভারেজ সমস্যা / ডেড জোন ও ধীরগতি",
        turnaroundEn: "Same-Day (2 – 4 Hours On-Site)",
        turnaroundBn: "একই দিনে (২ – ৪ ঘণ্টা অন-সাইট)",
        warrantyEn: "Full Coverage & Speed Assurance",
        warrantyBn: "সম্পূর্ণ কভারেজ ও স্পিড নিশ্চয়তা",
        estCostEn: "৳1,500 – ৳4,000 (Plus equipment)",
        estCostBn: "৳১,৫০০ – ৳৪,০০০ (ডিভাইস ব্যতীত)",
        tipEn: "Dual-band mesh roaming and beamforming antenna realignment for seamless handoffs.",
        tipBn: "মেশ নেটওয়ার্ক ও চ্যানেল অপটিমাইজেশন করে হাই-স্পিড কভারেজ।"
      },
      {
        id: "lan-cabling",
        nameEn: "Structured LAN Cabling & Patch Panel Termination",
        nameBn: "অফিস ল্যান ওয়্যারিং ও ক্যাবল নেটওয়ার্কিং",
        turnaroundEn: "Scheduled (1 – 2 Days)",
        turnaroundBn: "নির্ধারিত সূচি (১ – ২ দিন)",
        warrantyEn: "1-Year Physical Infrastructure Warranty",
        warrantyBn: "১ বছরের নেটওয়ার্ক অবকাঠামো ওয়ারেন্টি",
        estCostEn: "Custom Quote by Node Count",
        estCostBn: "নোড ও দূরত্বের ভিত্তিতে নির্ধারিত কোটেশন",
        tipEn: "Gigabit-certified CAT6 cabling, RJ45 crimping, cable trunking, and fluke testing.",
        tipBn: "ক্যাট-৬ স্ট্যান্ডার্ড ক্যাবল ও ফ্লুক টেস্ট করে প্যাকেট লস মুক্ত কানেকশন।"
      },
      {
        id: "router-firewall",
        nameEn: "MikroTik / Router QoS, Bandwidth Management & Firewall",
        nameBn: "রাউটার কিউওএস / ব্যান্ডউইথ ম্যানেজমেন্ট ও ফায়ারওয়াল",
        turnaroundEn: "Same-Day (2 – 3 Hours)",
        turnaroundBn: "একই দিনে (২ – ৩ ঘণ্টা)",
        warrantyEn: "30-Day Configuration Backup Support",
        warrantyBn: "৩০ দিনের কনফিগারেশন ব্যাকআপ সাপোর্ট",
        estCostEn: "৳1,500 – ৳3,500",
        estCostBn: "৳১,৫০০ – ৳৩,৫০০",
        tipEn: "Prioritize Zoom/Meet calls, prevent YouTube/torrent hogging, and block malicious ports.",
        tipBn: "ব্যান্ডউইথ ভাগ করে নিরবচ্ছিন্ন ভিডিও কল ও কাজের ইন্টারনেট স্পিড নিশ্চিতকরণ।"
      },
      {
        id: "nas-storage",
        nameEn: "Central NAS / File Server Sharing & Auto-Backup",
        nameBn: "কেন্দ্রীয় ফাইল সার্ভার ও অটোমেটিক ব্যাকআপ সেটআপ",
        turnaroundEn: "24 Hours",
        turnaroundBn: "২৪ ঘণ্টা",
        warrantyEn: "Data Redundancy & Security Assurance",
        warrantyBn: "ডাটা রিডানড্যান্সি ও ব্যাকআপ নিশ্চয়তা",
        estCostEn: "৳2,500 – ৳6,000",
        estCostBn: "৳২,৫০০ – ৳৬,০০০",
        tipEn: "RAID disk redundancy with automated scheduled cloud sync for total disaster recovery.",
        tipBn: "রেইড কনফিগারেশন করে হার্ডডিস্ক নষ্ট হলেও ডাটা নিরাপদ রাখার ব্যবস্থা।"
      }
    ]
  }
};

export default function RepairEstimator() {
  const { isBengali } = useLanguage();
  const [selectedDevice, setSelectedDevice] = useState<DeviceType>("laptop");
  const currentDevice = repairCatalog[selectedDevice];
  const [selectedIssueId, setSelectedIssueId] = useState<string>(currentDevice.issues[0].id);

  // When device changes, set issue to first item of that device
  const handleDeviceChange = (device: DeviceType) => {
    setSelectedDevice(device);
    setSelectedIssueId(repairCatalog[device].issues[0].id);
  };

  const currentIssue =
    currentDevice.issues.find((i) => i.id === selectedIssueId) || currentDevice.issues[0];

  // Pre-filled WhatsApp message
  const whatsappQuery = `*Repair Turnaround & Quote Request - HijiBusy Center*%0A%0A*Device:* ${encodeURIComponent(
    currentDevice.titleEn
  )}%0A*Issue:* ${encodeURIComponent(currentIssue.nameEn)}%0A*Turnaround Guidance:* ${encodeURIComponent(
    currentIssue.turnaroundEn
  )}%0A*Warranty:* ${encodeURIComponent(
    currentIssue.warrantyEn
  )}%0A%0AHello HijiBusy Team, please let me know current technician availability and verify replacement part cost for this issue.`;

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${whatsappQuery}`;

  return (
    <section className="bg-white rounded-3xl border border-slate-200/90 shadow-card p-6 sm:p-10 transition-all">
      {/* Section Header */}
      <div className="max-w-3xl mb-8 space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-skyLight border border-brand-sky/20 text-xs font-bold text-brand-royal">
          <Sparkles className="w-3.5 h-3.5 text-brand-sky" />
          <span>{isBengali ? "ইন্টারেক্টিভ সার্ভিস এস্টিমেটর" : "Interactive Service Estimator"}</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-royalDark tracking-tight">
          {isBengali ? "রিপায়ার সময় ও ওয়ারেন্টি এস্টিমেটর" : "Instant Repair Turnaround & Warranty Estimator"}
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          {isBengali
            ? "আপনার ডিভাইসের ধরন এবং সমস্যা নির্বাচন করুন। সাথে সাথেই সম্ভাব্য কাজের সময়, ওয়ারেন্টি কভারেজ এবং আনুমানিক খরচ দেখুন।"
            : "Select your device and diagnosed symptom to view expected bench turnaround, warranty coverage, and trigger an instant WhatsApp consultation."}
        </p>
      </div>

      {/* Device Selection Bar */}
      <div className="mb-8">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
          1. {isBengali ? "ডিভাইস নির্বাচন করুন" : "Select Device Type"}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {(Object.keys(repairCatalog) as DeviceType[]).map((devKey) => {
            const dev = repairCatalog[devKey];
            const isSelected = selectedDevice === devKey;
            const Icon = dev.icon;
            return (
              <button
                key={devKey}
                type="button"
                onClick={() => handleDeviceChange(devKey)}
                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all text-center ${
                  isSelected
                    ? "bg-brand-royal text-white border-brand-royal shadow-md scale-[1.02]"
                    : "bg-surface-muted text-slate-700 border-slate-200 hover:border-brand-sky hover:bg-white"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isSelected ? "bg-brand-royal text-white" : "bg-white text-brand-royal shadow-xs"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs font-bold ${isBengali ? "font-bengali" : ""}`}>
                  {isBengali ? dev.titleBn : dev.titleEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Issue Selection vs Live Estimate Result Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Issue Selector (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            2. {isBengali ? "সমস্যা বা সার্ভিস ধরন নির্বাচন করুন" : "Select Issue or Service Type"}
          </label>
          <div className="space-y-2.5">
            {currentDevice.issues.map((issue) => {
              const isSelected = selectedIssueId === issue.id;
              return (
                <button
                  key={issue.id}
                  type="button"
                  onClick={() => setSelectedIssueId(issue.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                    isSelected
                      ? "bg-brand-skyLight border-brand-royal ring-2 ring-brand-royal/20 shadow-xs"
                      : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center mt-0.5 flex-shrink-0 transition-colors ${
                        isSelected ? "bg-brand-royal text-white" : "border-2 border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <h4
                        className={`text-sm font-semibold text-brand-royalDark ${
                          isBengali ? "font-bengali text-base" : ""
                        }`}
                      >
                        {isBengali ? issue.nameBn : issue.nameEn}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {isBengali ? issue.turnaroundBn : issue.turnaroundEn}
                        </span>
                        <span>•</span>
                        <span className="text-emerald-600 font-medium">
                          {isBengali ? issue.warrantyBn : issue.warrantyEn}
                        </span>
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-4 h-4 flex-shrink-0 transition-transform ${
                      isSelected ? "text-brand-royal translate-x-1" : "text-slate-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Estimate Card (5 Columns) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-brand-royal to-brand-royalDark text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-6 border border-slate-700/60 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-44 h-44 bg-brand-sky/10 rounded-full blur-2xl pointer-events-none" />

          {/* Badge */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-700/80 pb-4">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-brand-sky flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              {isBengali ? "লাইভ এস্টিমেশন বিবরণ" : "Live Estimate Summary"}
            </span>
            <span className="text-[11px] font-semibold bg-white/10 px-2.5 py-0.5 rounded-full text-slate-300">
              {isBengali ? currentDevice.titleBn : currentDevice.titleEn}
            </span>
          </div>

          {/* Issue Title Highlight */}
          <div>
            <h3 className="text-lg font-bold text-white leading-snug">
              {isBengali ? currentIssue.nameBn : currentIssue.nameEn}
            </h3>
          </div>

          {/* 3 Metric Badges: Turnaround, Warranty, Cost */}
          <div className="grid grid-cols-1 gap-3 text-xs">
            {/* Turnaround */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-sky/20 text-brand-sky flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-medium">
                  {isBengali ? "আনুমানিক সময় (Turnaround)" : "Expected Turnaround"}
                </p>
                <p className="text-sm font-bold text-white">
                  {isBengali ? currentIssue.turnaroundBn : currentIssue.turnaroundEn}
                </p>
              </div>
            </div>

            {/* Warranty */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-medium">
                  {isBengali ? "ওয়ারেন্টি কভারেজ" : "Warranty Coverage"}
                </p>
                <p className="text-sm font-bold text-emerald-300">
                  {isBengali ? currentIssue.warrantyBn : currentIssue.warrantyEn}
                </p>
              </div>
            </div>

            {/* Estimated Price Range */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-brand-sky/20 text-brand-sky flex items-center justify-center flex-shrink-0">
                <Tag className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-medium">
                  {isBengali ? "আনুমানিক খরচ নির্দেশিকা" : "Estimated Price Guide"}
                </p>
                <p className="text-sm font-bold text-blue-200">
                  {isBengali ? currentIssue.estCostBn : currentIssue.estCostEn}
                </p>
              </div>
            </div>
          </div>

          {/* Advice / Note */}
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/70 text-xs text-slate-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-brand-sky mt-0.5 flex-shrink-0" />
            <p className="leading-relaxed">
              {isBengali ? currentIssue.tipBn : currentIssue.tipEn}
            </p>
          </div>

          {/* Direct WhatsApp Quote Trigger Action */}
          <div className="pt-2 space-y-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <MessageSquare className="w-4 h-4 fill-white/20" />
              <span>{isBengali ? "হোয়াটসঅ্যাপে সরাসরি কোটেশন নিন" : "Get WhatsApp Quote Now"}</span>
            </a>

            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1 pt-1">
              <span>{isBengali ? "জরুরি সাপোর্ট দরকার?" : "Need urgent tech support?"}</span>
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-brand-sky font-semibold hover:underline flex items-center gap-1"
              >
                <PhoneCall className="w-3 h-3" />
                <span>{siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
