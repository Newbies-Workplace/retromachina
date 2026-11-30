import React, { useState } from "react";
import { useNavigate } from "react-router";
import lineSvg from "@/assets/images/line.svg?inline";
import { UserAvatar } from "@/components/molecules/user_avatar/UserAvatar";
import { Menu } from "@/components/organisms/menu/Menu";
import { PreferencesDialogContent } from "@/components/organisms/menu/PreferencesDialogContent";
import { AvatarGroup, AvatarStatus } from "@/components/ui/avatar";
import { Dialog } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/context/user/UserContext.hook";
import { cn } from "@/lib/utils";

interface NavbarProps {
  avatarProps?: {
    isReady?: boolean;
  };
  topContent?: React.ReactNode;
  /** Shown between the logo and the actions on wide screens and as its own
   * row under them on narrow ones (e.g. the retro stage dial). */
  centerContent?: React.ReactNode;
  children?: React.ReactNode;
}

const Navbar: React.FC<NavbarProps> = ({
  children,
  topContent,
  centerContent,
  avatarProps,
}) => {
  const navigate = useNavigate();
  const { user } = useUser();
  const [preferencesOpen, setPreferencesOpen] = useState(false);
  return (
    <header
      className={
        "sticky top-0 left-0 z-30 flex w-full shrink-0 flex-col bg-linear-to-b from-walnut to-walnut-deep pb-1 shadow-sm"
      }
    >
      <div
        className={
          "flex min-h-13 w-full flex-row flex-wrap items-center gap-x-3 px-3 sm:px-4"
        }
      >
        <button
          type="button"
          aria-label="Przejdź do strony głównej"
          onClick={() => navigate("/")}
          className={
            "font-harlow-solid-italic text-2xl sm:text-3xl text-secondary-foreground cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          }
        >
          Retromachine
        </button>

        {/* Rendered once: its own full-width row on narrow screens, between
            the logo and the actions from lg up. */}
        {centerContent && (
          <div
            className={
              "order-last flex min-w-0 basis-full justify-center pb-2 lg:order-none lg:mx-2 lg:basis-auto lg:flex-1 lg:pb-0 xl:mx-6"
            }
          >
            <div className={"w-full max-w-2xl"}>{centerContent}</div>
          </div>
        )}

        <div
          className={
            "ml-auto flex h-13 min-w-0 items-center justify-end gap-2 sm:gap-4"
          }
        >
          <div
            className={
              "flex h-full min-w-0 flex-row items-start justify-end gap-2 sm:gap-4"
            }
          >
            {topContent}
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                aria-label="Otwórz menu konta"
                data-testid="user-menu-trigger"
                className="z-20 flex size-9 cursor-pointer items-center justify-center rounded-full bg-background outline-none transition-transform duration-150 active:scale-[0.97] focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <AvatarGroup>
                  <UserAvatar avatarUrl={user?.avatar_link} name={user?.nick}>
                    {avatarProps?.isReady && <AvatarStatus />}
                  </UserAvatar>
                </AvatarGroup>
              </button>
            </DropdownMenuTrigger>
            <Menu onOpenPreferences={() => setPreferencesOpen(true)} />
          </DropdownMenu>

          <Dialog open={preferencesOpen} onOpenChange={setPreferencesOpen}>
            <PreferencesDialogContent />
          </Dialog>
        </div>
      </div>

      {!!children && (
        <div
          className={"flex justify-center items-center overflow-hidden w-full"}
        >
          {children}
        </div>
      )}

      <div
        className={cn("w-full h-1.5 bg-repeat-x mt-auto")}
        style={{
          backgroundImage: `url("${lineSvg}")`,
        }}
      />
    </header>
  );
};

export default Navbar;
