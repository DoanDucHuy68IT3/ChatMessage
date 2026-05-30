export function loadConversation(): any {
  console.log(
    '%cINIT CONVERSATION',
    'color:purple;font-weight:bold;'
  );
  const raw = localStorage.getItem('current_group');
  console.log(
    '%cRAW GROUP STORAGE:',
    'color:gray;font-weight:bold;',
    raw
  );
  if (!raw) {
    console.error(
      '%cNO current_group FOUND',
      'color:red;font-weight:bold;'
    );
    return null;
  }
  const conversation = JSON.parse(raw);
  console.log(
    '%cCONVERSATION:',
    'color:green;font-weight:bold;',
    conversation
  );
  return conversation;
}