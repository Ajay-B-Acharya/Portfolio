declare module "lucide-react" {
  import { FC, SVGProps } from "react";

  export interface IconProps extends SVGProps<SVGSVGElement> {
    size?: number | string;
    strokeWidth?: number | string;
  }

  export const Download: FC<IconProps>;
  export const ArrowUpRight: FC<IconProps>;
  export const X: FC<IconProps>;
  export const Github: FC<IconProps>;
  export const ExternalLink: FC<IconProps>;
  export const Sparkles: FC<IconProps>;
  export const Code: FC<IconProps>;
  export const Award: FC<IconProps>;
  export const Briefcase: FC<IconProps>;
  export const Mail: FC<IconProps>;
  export const User: FC<IconProps>;
}
