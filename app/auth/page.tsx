'use client'
import {useActionState} from "react";
import FormInput from '@/components/ui/form/FormInput'
import UiButton from '@/components/ui/button/Button'
import {siteConfig} from "@/constants/sites";
import UiCard from "@/components/ui/card/Card";
import {loginAction} from "@/app/actions/auth-actions";
export default function authPage() {
    const [state, formAction, isPending ] = useActionState(loginAction, undefined)
    return (
        <main className={`container mx-auto h-[69vh] text-center flex flex-col items-center justify-center`}>
            <div className="w-lg">
                <h1 className="mb-2 text-2xl">Welcome to {siteConfig.appName} website </h1>
                <UiCard>
                    <form action={formAction}>
                        <div className={'mt-2'}>
                            <FormInput
                                name={"email"}
                                type={'email'}
                                title={"Email"}
                                placeholder='example@gmail.com'
                            />
                        </div>
                        <div className={'mt-2'}>
                            <FormInput
                                name={"password"}
                                type={'password'}
                                title={"Password"}
                                placeholder='Enter your password'
                            />
                        </div>
                        {state?.message && (
                            <div className="mt-2 p-3 text-sm bg-red-100 text-red-700 rounded">
                                {state.message}
                            </div>
                        )}
                        <UiButton className={'w-full mt-4'} isLoading={isPending}>Login</UiButton>
                    </form>
                </UiCard>
            </div>
        </main>
    )
}
