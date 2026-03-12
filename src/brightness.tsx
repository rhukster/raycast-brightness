import { showHUD, LaunchProps } from "@raycast/api";
import { execSync } from "child_process";

const BRIGHTNESS_BIN = "/Users/rhuk/bin/brightness";

export default async function Command(
  props: LaunchProps<{ arguments: { level: string } }>,
) {
  const input = props.arguments.level.trim();
  const level = parseFloat(input);

  if (isNaN(level) || level < 0 || level > 1) {
    await showHUD("Invalid brightness — enter a value between 0 and 1");
    return;
  }

  try {
    execSync(`${BRIGHTNESS_BIN} ${level}`);
    await showHUD(`Brightness set to ${level}`);
  } catch (error) {
    await showHUD("Failed to set brightness");
  }
}
