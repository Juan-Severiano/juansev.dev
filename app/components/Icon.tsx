import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUpRight01Icon, ArrowRight02Icon, ArrowDown02Icon, ArrowUp02Icon, ArrowLeft02Icon,
  GithubIcon, Linkedin01Icon, YoutubeIcon, Add01Icon, Cancel01Icon, Menu01Icon, JavaIcon,
  ChatGptIcon, SparklesIcon, Mail01Icon, CodeIcon,
} from "@hugeicons/core-free-icons";

const icons = {
  external: ArrowUpRight01Icon, right: ArrowRight02Icon, down: ArrowDown02Icon,
  up: ArrowUp02Icon, back: ArrowLeft02Icon, github: GithubIcon, linkedin: Linkedin01Icon,
  youtube: YoutubeIcon, add: Add01Icon, close: Cancel01Icon, menu: Menu01Icon,
  java: JavaIcon, ai: ChatGptIcon, sparkle: SparklesIcon, mail: Mail01Icon, code: CodeIcon,
};

export function Icon({name}: {name: keyof typeof icons}) {
  return <HugeiconsIcon className="ui-icon" aria-hidden="true" icon={icons[name]} size={20} strokeWidth={1.8} />;
}
