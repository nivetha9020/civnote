export function downloadTextFile(filename, content, mimeType = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function buildJournalMarkdown(state) {
  const lines = [
    '# CivNote — Civic Participation Journal',
    `Resident: ${state.profile.name} (${state.profile.ward}, ${state.profile.city})`,
    `Exported: ${new Date().toLocaleDateString('en-US')}`,
    `Total Entries: ${state.entries.length} | Service Requests: ${state.requests.length}`,
    '',
    '---',
    ''
  ];

  state.entries.forEach((e) => {
    lines.push(`## ${e.title}`);
    lines.push(`- **Date:** ${e.date} | **Category:** ${e.category} | **Outcome:** ${e.outcome}`);
    if (e.location) lines.push(`- **Location:** ${e.location}`);
    if (e.ticketId) lines.push(`- **311 Ticket:** #${e.ticketId}`);
    if (e.tags?.length) lines.push(`- **Tags:** ${e.tags.map((t) => `#${t}`).join(' ')}`);
    lines.push('');
    lines.push(e.notes || '');
    if (e.checklist?.length) {
      lines.push('');
      lines.push('**Action Items:**');
      e.checklist.forEach((c) => lines.push(`- [${c.done ? 'x' : ' '}] ${c.text}`));
    }
    lines.push('\n---\n');
  });

  return lines.join('\n');
}
