"use client";

import React from "react";
import { Badge, MantineSize } from "@mantine/core";

/**
 * Canonical status vocabulary for deals and engagements across all three
 * user types. Add new statuses here; never hand-roll status pills in feature
 * code. Part of J-Plot (SUPER-338).
 */
export type DealStatus =
  // Offer lifecycle
  | "offer_sent"
  | "offer_accepted"
  | "offer_declined"
  | "invite_sent"
  | "invite_accepted"
  | "inviteAccepted"
  | "invite_signed"
  | "inviteSigned"
  | "reviewdeal"
  // Contract lifecycle
  | "contract_sent"
  | "contracted"
  | "in_progress"
  | "awaiting_approval"
  // Terminal
  | "completed"
  | "dropped"
  | "rejected"
  | "expired"
  // Fallback
  | (string & {});

// Mantine Badge color keys. "gray" is the fallback for unknown statuses so
// we always render something rather than crashing on a new backend enum value.
const STATUS_COLOR: Record<string, string> = {
  offer_sent: "blue",
  offer_accepted: "yellow",
  offer_declined: "red",
  invite_sent: "blue",
  invite_accepted: "cyan",
  inviteAccepted: "cyan",
  invite_signed: "cyan",
  inviteSigned: "cyan",
  reviewdeal: "yellow",
  contract_sent: "cyan",
  contracted: "green",
  in_progress: "green",
  awaiting_approval: "yellow",
  completed: "teal",
  dropped: "red",
  rejected: "red",
  expired: "gray",
};

const STATUS_LABEL: Record<string, string> = {
  offer_sent: "Offer Sent",
  offer_accepted: "Offer Accepted",
  offer_declined: "Offer Declined",
  invite_sent: "Invite Sent",
  invite_accepted: "Invite Accepted",
  inviteAccepted: "Invite Accepted",
  invite_signed: "Invite Signed",
  inviteSigned: "Invite Signed",
  reviewdeal: "Changes to Review",
  contract_sent: "Contract Sent",
  contracted: "Contracted",
  in_progress: "In Progress",
  awaiting_approval: "Awaiting Approval",
  completed: "Completed",
  dropped: "Dropped",
  rejected: "Rejected",
  expired: "Expired",
};

interface StatusBadgeProps {
  status: DealStatus;
  size?: MantineSize;
}

export function StatusBadge({ status, size = "sm" }: StatusBadgeProps) {
  const color = STATUS_COLOR[status] ?? "gray";
  const label = STATUS_LABEL[status] ?? status;

  return (
    <Badge size={size} color={color} variant="light" radius="sm">
      {label}
    </Badge>
  );
}
