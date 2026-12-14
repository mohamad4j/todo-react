// providers/UserProvider.tsx
'use client';

import { createContext, useContext } from 'react';

import type {User} from '@/types/user'

const UserContext = createContext<User>(null);

export function UserProvider({
                                 children,
                                 user,
                             }: {
    children: React.ReactNode;
    user: User;
}) {
    return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
}

// کاستوم هوک برای استفاده راحت در کامپوننت‌های کلاینت
export const useUser = () => useContext(UserContext);
