import { Page, Response } from '@playwright/test';

export async function waitForApiResponse(
    page: Page,
    endpoint: string,
    method: string = 'POST',
    status: number = 200
): Promise<Response> {

    return page.waitForResponse(response => {

        return (
            response.url().includes(endpoint) &&
            response.request().method() === method &&
            response.status() === status
        );

    }, { timeout: 30_000 });
}
