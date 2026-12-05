
export type MessageRecord = {
  id: string;
  authorId: string;
  timestamp: number;
};

export function hideMessage(
  hiddenIds: string[],
  messageId: string
): string[] {
  return [...new Set([...hiddenIds, messageId])];
}

export function unhideMessage(
  hiddenIds: string[],
  messageId: string
): string[] {
  return hiddenIds.filter(id => id !== messageId);
}

export function getMessagesBeforeDate(
  messages: MessageRecord[],
  userId: string,
  date: string
): string[] {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return [];

  const cutoff = new Date(`${date}T00:00:00`).getTime();

  if (Number.isNaN(cutoff)) return [];

  return messages
    .filter(message =>
      message.authorId === userId &&
      message.timestamp < cutoff
    )
    .map(message => message.id);
}
