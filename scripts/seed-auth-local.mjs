import { createClient } from '@supabase/supabase-js';
import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'http://127.0.0.1:54321';
const isLocalUrl = /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(?:\/|$)/i.test(url);
if (!isLocalUrl) {
  throw new Error('Synthetic seed is allowed only for localhost or 127.0.0.1');
}
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!serviceRoleKey) {
  throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for synthetic local seed');
}

const service = createClient(url, serviceRoleKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const users = [
  {
    email: 'col.synthetic@srod.local',
    username: 'col.synthetic',
    profile: 'COL',
  },
  {
    email: 'sup.synthetic@srod.local',
    username: 'sup.synthetic',
    profile: 'SUP',
  },
  {
    email: 'adm.synthetic@srod.local',
    username: 'adm.synthetic',
    profile: 'ADM',
  },
];

for (const user of users) {
  const password = `Srod-${randomBytes(18).toString('base64url')}-A1`;
  const { data, error } = await service.auth.admin.createUser({
    email: user.email,
    password,
    email_confirm: true,
    user_metadata: { username: user.username },
  });
  if (error) {
    const { data: existing } = await service.auth.admin.listUsers();
    const found = existing?.users.find((candidate) => candidate.email === user.email);
    if (!found) throw error;
  } else if (!data.user) {
    throw new Error('Synthetic auth user was not created');
  }

  const { data: existing } = await service.auth.admin.listUsers();
  const authUser = existing?.users.find((candidate) => candidate.email === user.email);
  if (!authUser) throw new Error(`Synthetic auth user not found: ${user.email}`);

  const { error: resetError } = await service.auth.admin.updateUserById(authUser.id, {
    password,
    email_confirm: true,
    user_metadata: { username: user.username },
  });
  if (resetError) throw resetError;

  const { error: seedError } = await service.rpc('admin_seed_synthetic', {
    p_auth_id: authUser.id,
    p_username: user.username,
    p_profile_code: user.profile,
  });
  if (seedError) throw seedError;

  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (publishableKey) {
    const browser = createClient(url, publishableKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { data: signedIn, error: signInError } = await browser.auth.signInWithPassword({
      email: user.email,
      password,
    });
    if (signInError || !signedIn.session) {
      throw signInError ?? new Error(`Synthetic login failed: ${user.email}`);
    }
    const { error: sessionError } = await browser.rpc('begin_srod_session', {
      p_auth_identifier: signedIn.user.id,
    });
    if (sessionError) throw sessionError;
    await browser.auth.signOut();
  }

  if (user.profile === 'COL') {
    writeFileSync(
      '/tmp/srod-ui1203-auth.json',
      JSON.stringify({ identifier: user.username, password }),
    );
  }
}

console.log('Synthetic local identities: created or reused');
