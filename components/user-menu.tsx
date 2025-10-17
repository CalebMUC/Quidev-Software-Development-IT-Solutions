"use client"

import { useState } from "react"
import { Settings, Moon, Sun, User, CreditCard, LogOut } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function UserMenu() {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    // In a real app, this would update the theme
    document.documentElement.classList.toggle("dark")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative hover:bg-accent transition-colors"
          aria-label="Settings menu"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 bg-card border-border">
        <DropdownMenuLabel className="text-foreground">My Account</DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-border" />

        <DropdownMenuItem className="cursor-pointer hover:bg-accent transition-colors">
          <User className="w-4 h-4 mr-2" />
          <span>Edit Profile</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer hover:bg-accent transition-colors">
          <CreditCard className="w-4 h-4 mr-2" />
          <span>Change Plan</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="cursor-pointer hover:bg-accent transition-colors" onClick={toggleDarkMode}>
          {isDarkMode ? (
            <>
              <Sun className="w-4 h-4 mr-2" />
              <span>Light Mode</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 mr-2" />
              <span>Dark Mode</span>
            </>
          )}
        </DropdownMenuItem>

        <DropdownMenuSeparator className="bg-border" />

        <DropdownMenuItem className="cursor-pointer hover:bg-accent transition-colors text-destructive focus:text-destructive">
          <LogOut className="w-4 h-4 mr-2" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
