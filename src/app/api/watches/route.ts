import { NextResponse } from 'next/server';

export interface Watch {
  id: string;
  name: string;
  materials: string;
  price: string;
  imageUrl: string;
  imageAlt: string;
  style: string;
}

const watches: Watch[] = [
  {
    id: "1",
    name: "Tourbillon Volant",
    materials: "Rose Gold & Alligator",
    price: "$145,000",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1mioMrL5UKujZbgmi3GSV5zw4KvdaYQcRjtWZIXedOUaZaxTlxsF85W3ox5FypxyXX5leUlVRT7cQVSgQztAnhAdI6mDxYjQ0F5eIud2SaEuJc8uotF8sL6VBgUO8pHOgl8QfGBv3jRozd0DJTzYSDy8Qq2UiPakF3IVrphsCF5QG4gdhinTHeleqwiABXhW9Fx_lKd7h7fic44G7cFyZNt65BROgFFWSqTa-24dQuBDV9QkfW2O0x1oYd81cxFufDhRwHKigsFc",
    imageAlt: "Tourbillon Volant",
    style: "contrast-125"
  },
  {
    id: "2",
    name: "Éclipse Noir",
    materials: "Platinum & Obsidian",
    price: "$98,000",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCgTE9mdfrLaJHWCamxVFgNAlXKUCcct5N8_hs_EzE9R4ywtc0XrS1Q9ZG6fLma7fK1Zfp_VfKZpWlJAm6yA_TKLE0vWoxYC6eZoU8PVvaQ1Rj1ID-JpXq7xVGQlSIiE6HF2m3os2KCBbq2J4MaVGisM4EnoCVOjqn6WLC_FlCK8tSYpQujh9YZeCvNy7POYs5_uv6b3C5BG9frSbLNrU8LDXE7W7nTsvFe0fUpE_obx_pAOh-CZza0CtwpnhOPfMYjaKLYMPqAg2c",
    imageAlt: "Éclipse Noir",
    style: "contrast-125 grayscale"
  },
  {
    id: "3",
    name: "Chronographe Céleste",
    materials: "White Gold & Sapphire",
    price: "$112,500",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUPoLuFWMrnFg9zGd2TtRs_VAs8KTQ3DBIGBpiyTmkSYfxYP5nHGlWtj8F_2EQgqRFIF-UxiqGXFmJ8yhvNYpFR5LnVOFFnfdfLkxgYHAiPlIHujOiyImxZ-aSIc7j0p0Bt94XuR8vDBHAJzoabI0_oXOsioi61TsWcPVyAWwGc1sIrIeraViFapnNefi9CGZegSo4Iwor6jtMYBzNkG4lSBzN1JgJn92dbtpWTRbdKDKVaAVeVaAY2VzPOVnEnC97AZcen914XoM",
    imageAlt: "Chronographe Céleste",
    style: "contrast-125"
  }
];

export async function GET() {
  return NextResponse.json(watches);
}
