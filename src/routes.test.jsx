import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/dom';

// Smoke test: boot the real entry point (src/index.jsx) at a given URL
// and check that the router renders the expected screen.
async function bootAt(path) {
    window.history.pushState({}, '', path);
    vi.resetModules();
    await import('./index.jsx');
}

describe('app routes', () => {
    beforeEach(() => {
        document.body.innerHTML = '<div id="root"></div>';
    });

    afterEach(() => {
        document.body.innerHTML = '';
    });

    it('renders the Hudson Charters home page at /', async () => {
        await bootAt('/');
        expect(
            await screen.findByRole('heading', {
                level: 1,
                name: 'Hudson Charters',
            })
        ).toBeInTheDocument();
        expect(
            screen.getByRole('link', { name: "Let's Get Started!" })
        ).toHaveAttribute('href', '/Inquire');
    });

    it('redirects an unknown route to the 404 page', async () => {
        await bootAt('/this-route-does-not-exist');
        expect(
            await screen.findByText(/Placeholder 404 page/)
        ).toBeInTheDocument();
        expect(window.location.pathname).toBe('/404');
    });
});
