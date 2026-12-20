function relativeLuminance(hex: string): number | undefined {
  const color = /^#[0-9a-f]{3}$/i.test(hex) ? hex.replace(/([0-9a-f])/gi, '$1$1') : hex;

  if (!/^#[0-9a-f]{6}$/i.test(color)) {
    return undefined;
  }

  const linearChannel = (start: number) => {
    const channel = Number.parseInt(color.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  };

  return 0.2126 * linearChannel(1) + 0.7152 * linearChannel(3) + 0.0722 * linearChannel(5);
}

export function contrastRatio(foreground: string, background: string): number | undefined {
  const foregroundLuminance = relativeLuminance(foreground);
  const backgroundLuminance = relativeLuminance(background);

  if (foregroundLuminance === undefined || backgroundLuminance === undefined) {
    return undefined;
  }

  return (
    (Math.max(foregroundLuminance, backgroundLuminance) + 0.05) /
    (Math.min(foregroundLuminance, backgroundLuminance) + 0.05)
  );
}
