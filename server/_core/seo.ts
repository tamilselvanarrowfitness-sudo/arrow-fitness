import { PRODUCTS } from "../../client/src/data/site";

type SeoPage = { title: string; description: string; body: string; private?: boolean };

const pages: Record<string, SeoPage> = {
  "/": { title: "ARROW FITNESS | Strength Training in Vallam", description: "Strength training, personal coaching, membership plans, and a supportive fitness community in Vallam, Thanjavur.", body: "<h1>ARROW FITNESS — Make strength your direction.</h1><p>Strength training, personal coaching, membership plans, fitness essentials, and a supportive local community at Aalakkudi Road, Vallam, Thanjavur, Tamil Nadu 613403.</p><p>Explore our training approach, meet the coaches, compare gym membership plans, and visit ARROW FITNESS in Vallam.</p><p><a href=\"/membership\">Explore membership plans</a> · <a href=\"/trainers\">Meet the trainers</a> · <a href=\"/contact\">Contact the gym</a></p>" },
  "/about": { title: "About ARROW FITNESS | Vallam Gym", description: "Learn about the ARROW FITNESS story, training floor, facilities, and gym hours in Vallam, Thanjavur.", body: "<h1>A local gym. A forward mindset.</h1><p>ARROW FITNESS is built around thoughtful coaching, purposeful equipment, and a supportive community in Vallam, Thanjavur.</p><h2>Facilities and gym hours</h2><p>See the training floor and ask the owner to confirm the sample schedule before your visit.</p><p><a href=\"/contact\">Find the gym and ask a question</a></p>" },
  "/trainers": { title: "Personal Trainers | ARROW FITNESS Vallam", description: "Meet the ARROW FITNESS coaching team, areas of specialization, experience, and session enquiry options.", body: "<h1>Coaching that moves with you.</h1><p>Meet strength and conditioning, personal training, mobility, and functional fitness coaches at ARROW FITNESS in Vallam.</p><h2>Book a coaching session</h2><p>Trainer biographies are sample placeholders for owner review.</p><p><a href=\"/contact\">Ask about a session</a></p>" },
  "/membership": { title: "Gym Membership Plans | ARROW FITNESS", description: "Compare monthly, quarterly, half-yearly, and yearly ARROW FITNESS membership plans in Vallam.", body: "<h1>Choose your training rhythm.</h1><p>Review monthly, quarterly, half-yearly, and yearly training options, plus a personal training add-on.</p><p>Membership fees and offer details are sample values; confirm final prices and terms with the gym.</p><p><a href=\"/contact\">Ask about joining</a></p>" },
  "/store": { title: "Fitness Store | ARROW FITNESS Vallam", description: "Browse sample training supplements, protein, creatine, pre-workout, gloves, belts, shakers, and resistance bands.", body: "<h1>Training essentials from ARROW FITNESS.</h1><p>Explore a sample selection of protein, creatine, pre-workout, BCAA, gloves, lifting belts, shaker bottles, and resistance bands.</p><p>Product brands, specifications, sourcing, and inventory must be confirmed by the owner before sale.</p><p><a href=\"/cart\">Review your store cart</a></p>" },
  "/cart": { title: "Your Store Cart | ARROW FITNESS", description: "Review training products from the ARROW FITNESS sample store before requesting payment details.", body: "<h1>Your training kit.</h1><p>Review store items and request a payment link from the gym. No payment is collected by this demo checkout.</p><p><a href=\"/store\">Continue shopping</a></p>" },
  "/checkout": { title: "Order Request | ARROW FITNESS", description: "Send an ARROW FITNESS order request; payment details are not collected by this demo checkout.", body: "<h1>Request an order follow-up.</h1><p>Submit your contact details so the gym can confirm availability and share a UPI payment link. No card or UPI credentials are collected here.</p><p><a href=\"/store\">View the sample store</a></p>" },
  "/gallery": { title: "Gym Gallery | ARROW FITNESS Vallam", description: "View illustrative ARROW FITNESS training and community photography. Real member media requires owner approval.", body: "<h1>The work looks good on you.</h1><p>Explore illustrative gym training and community photography. Replace sample images with current gym photos, approved member transformations, and authorized video highlights.</p><p><a href=\"/contact\">Visit ARROW FITNESS</a></p>" },
  "/contact": { title: "Contact ARROW FITNESS | Vallam, Thanjavur", description: "Contact ARROW FITNESS at Aalakkudi Road, Vallam, Thanjavur, Tamil Nadu 613403.", body: "<h1>Contact ARROW FITNESS in Vallam.</h1><p>Aalakkudi Road, Vallam, Thanjavur, Tamil Nadu – 613403.</p><p>Find Vallam on Google Maps, start a WhatsApp click-to-chat, or send a gym enquiry.</p><p><a href=\"https://maps.app.goo.gl/z41ezoyvgVNBYi3L9\">Open Vallam in Google Maps</a> · <a href=\"/membership\">View membership plans</a></p>" },
  "/login": { title: "Member Login | ARROW FITNESS", description: "ARROW FITNESS member phone OTP sign-in status.", private: true, body: "<h1>Member access</h1><p>Phone number and one-time-code login will be enabled after the gym connects an OTP/SMS provider. No OTP is sent in this demo.</p><p><a href=\"/contact\">Contact the gym</a></p>" },
  "/member": { title: "Member Portal | ARROW FITNESS", description: "Private ARROW FITNESS member portal access.", private: true, body: "<h1>Member portal</h1><p>Member-specific account and training data requires verified phone authentication and an assigned account.</p><p><a href=\"/login\">View sign-in status</a></p>" },
  "/admin": { title: "Owner Dashboard | ARROW FITNESS", description: "Private owner management portal for ARROW FITNESS.", private: true, body: "<h1>ARROW FITNESS owner workspace</h1><p>Authorized owner account sign-in is required to access member, payment, inventory, and enquiry records.</p>" },
  "/coach": { title: "Coach Workspace | ARROW FITNESS", description: "Private ARROW FITNESS coaching workspace.", private: true, body: "<h1>ARROW FITNESS coach workspace</h1><p>Authorized coach account sign-in is required for assigned members and training plans.</p>" },
};

function escapeHtml(value: string) { return value.replace(/[&<>\"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" })[char]!); }
function resolvePath(url: string) { return url.split("?")[0] || "/"; }
export function renderSeoDocument(html: string, url: string) {
  const path = resolvePath(url);
  let productSlug = "";
  if (path.startsWith("/products/")) { try { productSlug = decodeURIComponent(path.slice("/products/".length)); } catch { productSlug = ""; } }
  const product = PRODUCTS.find(item => item.id === productSlug);
  const invalidProduct = path.startsWith("/products/") && !product;
  const productPage: SeoPage | undefined = product ? { title: `${product.name} | ARROW FITNESS Store`, description: `${product.detail} Sample price ${product.price} rupees. Confirm availability with ARROW FITNESS in Vallam, Thanjavur.`, body: `<h1>${escapeHtml(product.name)}</h1><p>${escapeHtml(product.detail)}</p><p>Sample price: ₹${product.price}. Store availability and product details are subject to owner confirmation.</p><p><a href=\"/store\">Back to the fitness store</a></p>` } : undefined;
  const fallback: SeoPage = { title: "Page Not Found | ARROW FITNESS", description: "This ARROW FITNESS page could not be found.", private: true, body: "<h1>Page not found.</h1><p>The requested page is not available.</p><p><a href=\"/\">Return to ARROW FITNESS</a></p>" };
  const page = pages[path] || productPage || fallback;
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const body = `<main class=\"seo-fallback\">${page.body}</main>`;
  let result = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  result = result.replace(/<meta\s+name=\"description\"[^>]*>/i, `<meta name=\"description\" content=\"${description}\" />`);
  result = result.replace(/<meta\s+name=\"robots\"[^>]*>/i, `<meta name=\"robots\" content=\"${page.private || invalidProduct ? "noindex, nofollow" : "index, follow"}\" />`);
  result = result.replace(/<meta\s+property=\"og:title\"[^>]*>/i, `<meta property=\"og:title\" content=\"${title}\" />`);
  result = result.replace(/<meta\s+property=\"og:description\"[^>]*>/i, `<meta property=\"og:description\" content=\"${description}\" />`);
  result = result.replace(/<meta\s+name=\"twitter:title\"[^>]*>/i, `<meta name=\"twitter:title\" content=\"${title}\" />`);
  result = result.replace(/<meta\s+name=\"twitter:description\"[^>]*>/i, `<meta name=\"twitter:description\" content=\"${description}\" />`);
  result = result.replace(/<meta\s+property=\"og:image\"[^>]*>/i, `<meta property=\"og:image\" content=\"https://files.manuscdn.com/user_upload_by_module/session_file/310519664113989909/yoQEUAAYqEcXyPmq.svg\" />`);
  result = result.replace(/<meta\s+name=\"twitter:image\"[^>]*>/i, `<meta name=\"twitter:image\" content=\"https://files.manuscdn.com/user_upload_by_module/session_file/310519664113989909/yoQEUAAYqEcXyPmq.svg\" />`);
  result = result.replace(/<div id=\"root\">[\s\S]*?<\/div>/i, `<div id=\"root\">${body}</div>`);
  return { html: result, status: path === "/404" || invalidProduct || !pages[path] && !productPage ? 404 : 200 };
}
