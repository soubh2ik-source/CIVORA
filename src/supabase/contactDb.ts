import { supabase } from './client';
import { DbContactMessageInput } from './types';

/** Saves a citizen inquiry from the Contact page into `contact_messages`. */
export async function submitContactMessage(
  input: DbContactMessageInput
): Promise<{ ok: boolean; errorMessage?: string }> {
  if (!supabase) {
    return { ok: true };
  }

  const { error } = await supabase.from('contact_messages').insert({
    name: input.name.trim(),
    email: input.email.trim(),
    area: input.area,
    department: input.department,
    ticket_id: input.ticketId?.trim() || null,
    message: input.message.trim(),
  });

  if (error) {
    console.error('Supabase insert contact_messages error:', error.message);
    return { ok: false, errorMessage: error.message };
  }

  return { ok: true };
}
