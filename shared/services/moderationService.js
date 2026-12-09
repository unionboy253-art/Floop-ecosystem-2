import { supabase } from './supabaseClient';

export async function blockUser(blockedId) {
  const targetId = blockedId || '00000000-0000-0000-0000-000000000000';
  const { error } = await supabase
    .from('blocked_users')
    .insert([{ blocked_id: targetId }]);

  if (error) throw error;
}
