import type { NextApiRequest, NextApiResponse } from 'next';
import { renderToStaticMarkup } from 'react-dom/server';
import TemplatePage from '@/components/template-page';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Verify request method
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Verify template secret
  const secret = req.headers['x-template-secret'];
  const expectedSecret = process.env.TEMPLATE_SECRET || 'default-secret';

  if (secret !== expectedSecret) {
    console.warn('Invalid template secret attempt');
    return res.status(403).json({ error: 'Forbidden' });
  }

  // Extract request data
  const { tenant, page = 'home' } = req.body;

  if (!tenant) {
    return res.status(400).json({ error: 'Missing tenant data' });
  }

  try {
    // Render template page
    const html = renderToStaticMarkup(<TemplatePage tenant={tenant} />);

    // Generate CSS with theme colors
    const css = generateCSS(tenant.theme);

    // Generate metadata
    const metadata = {
      title: tenant.seo?.title || `${tenant.branding?.businessName} - Modern Landing Page`,
      description: tenant.seo?.description || `${tenant.branding?.businessName} provides innovative solutions.`,
      keywords: tenant.seo?.keywords || [],
      fonts: [
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
      ]
    };

    // Return response
    res.status(200).json({
      html,
      css,
      metadata,
      cacheKey: `${tenant._id}-${page}`,
      ttl: 3600
    });
  } catch (error) {
    console.error('Template render error:', error);
    res.status(500).json({
      error: 'Template rendering failed',
      message: error instanceof Error ? error.message : 'Unknown error'
    });
  }
}

function generateCSS(theme: any): string {
  const primaryColor = theme?.primaryColor || '#3B82F6';
  const secondaryColor = theme?.secondaryColor || '#1D4ED8';
  const fontFamily = theme?.fontFamily || 'Inter, sans-serif';

  return `
    :root {
      --primary-color: ${primaryColor};
      --secondary-color: ${secondaryColor};
      --font-family: ${fontFamily};
    }

    body {
      font-family: var(--font-family);
    }

    .btn-primary {
      background-color: var(--primary-color);
      border-color: var(--primary-color);
    }

    .btn-primary:hover {
      background-color: var(--secondary-color);
      border-color: var(--secondary-color);
    }

    .text-primary {
      color: var(--primary-color);
    }

    .bg-primary {
      background-color: var(--primary-color);
    }

    .border-primary {
      border-color: var(--primary-color);
    }
  `;
}
