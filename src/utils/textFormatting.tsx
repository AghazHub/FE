import React from "react";
import { Text, List, MantineSize } from "@mantine/core";

/**
 * Formats legal text with proper styling and bullet points
 * Converts plain text with `-` prefixed lines into styled JSX with proper formatting
 */
export function formatLegalText(text: string, textSize: string = "sm") {
  if (!text) return null;

  // Split text into lines
  const lines = text.split("\n");
  const elements: React.ReactNode[] = [];
  let currentParagraph: string[] = [];
  let currentBullets: string[] = [];

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      elements.push(
        <Text key={`p-${elements.length}`} size={textSize} mb="xs" component="div">
          {currentParagraph.join(" ")}
        </Text>,
      );
      currentParagraph = [];
    }
  };

  const flushBullets = () => {
    if (currentBullets.length > 0) {
      elements.push(
        <List
          key={`list-${elements.length}`}
          size={textSize as MantineSize}
          spacing="xs"
          mb="xs"
        >
          {currentBullets.map((bullet, idx) => (
            <List.Item key={idx}>
              <Text size={textSize} component="span">
                {bullet}
              </Text>
            </List.Item>
          ))}
        </List>,
      );
      currentBullets = [];
    }
  };

  lines.forEach((line) => {
    const trimmedLine = line.trim();

    // Empty line - flush current content
    if (trimmedLine === "") {
      flushParagraph();
      flushBullets();
      return;
    }

    // Bullet point line (starts with -)
    if (trimmedLine.startsWith("-")) {
      flushParagraph();
      currentBullets.push(trimmedLine.substring(1).trim());
    } else {
      // Regular text line
      flushBullets();
      currentParagraph.push(trimmedLine);
    }
  });

  // Flush any remaining content
  flushParagraph();
  flushBullets();

  return <>{elements}</>;
}
