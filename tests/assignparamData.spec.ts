import { test as base } from '@playwright/test'

export type TestOption = {
    phone: string
}

export const test = base.extend<TestOption>({
    phone: ['standard_user', {option: true}]
})