"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { ChevronDown, X, XIcon } from "lucide-react";

export default function Navbar() {
  const [value, setValue] = useState("en");
  const [selectedLang, setSelectedLang] = useState("English");
  const [open, setOpen] = useState(false);
  const handleConfirm = () => {
    setSelectedLang(value);
  };
  return (
    <header className="w-full border-b border-[#D2D6DB] bg-white md:px-16 px-0">
      <div className="container mx-auto flex items-center justify-between py-4 md:px-16 px-4">
        <Image
          src="/images/logo.png"
          alt="Logo"
          width={120}
          height={40}
          className="object-contain"
        />
        <DropdownMenu open={open} onOpenChange={setOpen}>
          <DropdownMenuTrigger asChild>
            <Button
              className=" border-0  hover:bg-blue-200 hover:text-[#0153FF] bg-transparent text-[#0153FF]"
              size="sm"
            >
              <Image
                src="/icons/lang.svg"
                alt="Language"
                width={20}
                height={20}
                className="object-contain mr-2 "
              />
              {selectedLang === "en"
                ? "English"
                : selectedLang === "ar"
                ? "العربية"
                : "Spanish"}
              <ChevronDown
                color="#0153FF"
                className={`h-4 w-4  transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="p-4 md:w-80 w-64   space-y-3 flex flex-col gap-y-3"
          >
            <Label className="text-sm font-medium flex items-center  justify-between">
              {" "}
              Choose Language{" "}
              <XIcon
                className="cursor-pointer"
                onClick={() => setOpen(false)}
                width={18}
                color="#384250"
                height={18}
              />
            </Label>
            <RadioGroup value={value} onValueChange={setValue}>
              <div className="flex items-center space-x-2 justify-between space-y-2 has-[:checked]:bg-blue-300 cursor-pointer">
                <Label className={"text-[#6C737F] w-full cursor-pointer" }  htmlFor="en">
                  English
                </Label>
                <RadioGroupItem
                  className="
                  cursor-pointer
           [&>svg]:fill-[#0153FF]
            data-[state=checked]:border-[#0153FF]
             data-[state=checked]:[&>svg>circle]:fill-[#0153FF]
          "
                  value="en"
                  id="en"
                />
              </div>
              <div className="flex items-center space-x-2 justify-between space-y-2 has-[:checked]:bg-blue-300">
                <Label className={"text-[#6C737F] w-full cursor-pointer" } htmlFor="ar">
                  العربية
                </Label>
                <RadioGroupItem
                  className="
                  cursor-pointer
           [&>svg]:fill-[#0153FF]
            data-[state=checked]:border-[#0153FF]
             data-[state=checked]:[&>svg>circle]:fill-[#0153FF]
          "
                  value="ar"
                  id="ar"
                />
              </div>
              <div className="flex items-center space-x-2 justify-between space-y-2 has-[:checked]:bg-blue-300 ">
                <Label className={"text-[#6C737F] w-full cursor-pointer"}  htmlFor="sp">
                  Spanish
                </Label>
                <RadioGroupItem
                  className="
           [&>svg]:fill-[#0153FF]
            data-[state=checked]:border-[#0153FF]
             data-[state=checked]:[&>svg>circle]:fill-[#0153FF]
             cursor-pointer
          "
                  value="sp"
                  id="sp"
                />
              </div>
            </RadioGroup>

            <Button
              onClick={handleConfirm}
              className="w-full bg-[#0153FF] hover:bg-blue-700 rounded cursor-pointer"
            >
              Confirm
            </Button>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
