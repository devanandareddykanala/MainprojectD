import type { backendInterface, UserRole, BlogPost, WebLink, BackgroundConfig, CaffeineInfo, UserProfile, SiteStatistics, HeadingConfig, ConsentRecord } from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

export const mockBackend: backendInterface = {
  addBlogPost: async () => undefined,
  addWebLink: async () => undefined,
  assignCallerUserRole: async () => undefined,
  deleteBlogPost: async () => undefined,
  deleteWebLink: async () => undefined,
  editBlogPost: async () => undefined,
  editWebLink: async () => undefined,
  getAllAdminPrincipals: async () => [],
  getAllBlogPosts: async (): Promise<BlogPost[]> => [
    {
      id: BigInt(1),
      title: "Welcome to Develvyn Group",
      content: "Rooted in Nature. Built for You.",
      author: "aaaaa-aa" as unknown as Principal,
      timestamp: BigInt(Date.now()) * BigInt(1000000),
    },
  ],
  getAllWebLinks: async (): Promise<WebLink[]> => [
    { id: BigInt(1), url: "https://develvyn.com", title: "Develvyn Group", description: "Official website" },
  ],
  getBackendCanisterId: async () => "rrkah-fqaaa-aaaaa-aaaaq-cai",
  getBackgroundConfig: async (): Promise<BackgroundConfig> => ({
    pageBackgroundColor: "#f0fdf4",
    aboutCardColor: "#1B5E20",
    blogCardColor: "#E91E63",
    linksCardColor: "#0277BD",
  }),
  getCaffeineInfo: async (): Promise<CaffeineInfo | null> => ({
    content: "Develvyn Group LLP — Powered by Caffeine on ICP",
    lastUpdated: BigInt(Date.now()) * BigInt(1000000),
  }),
  getCaffeineInfoConfig: async () => ({
    sectionTitle: "About Develvyn Group",
    screens: [],
  }),
  getCallerUserProfile: async (): Promise<UserProfile | null> => ({
    name: "Guest User",
  }),
  getCallerUserRole: async (): Promise<UserRole> => "guest" as unknown as UserRole,
  getConsentLog: async (): Promise<[Principal, ConsentRecord][]> => [],
  getFrontendCanisterId: async () => "ryjl3-tyaaa-aaaaa-aaaba-cai",
  getHeadingConfig: async (): Promise<HeadingConfig> => ({
    text: "Rooted in Nature. Built for You.",
    font: "Plus Jakarta Sans",
    color: "#ffffff",
    backgroundColor: "#1B5E20",
    backgroundImageUrl: undefined,
  }),
  getOrderedWebLinks: async (): Promise<WebLink[]> => [
    { id: BigInt(1), url: "https://develvyn.com", title: "Develvyn Group", description: "Official website" },
  ],
  getSectionNames: async () => ({
    about: "About Us",
    blog: "Latest News",
    links: "Quick Links",
  }),
  getSectionOrder: async () => ["about", "links", "blog"],
  getSectionVisibility: async () => ({
    about: true,
    blog: true,
    links: true,
  }),
  getSiteStatistics: async (): Promise<SiteStatistics> => ({
    visitCount: BigInt(1234),
    blogPostsCount: BigInt(3),
    linksCount: BigInt(6),
    backendCanisterId: "rrkah-fqaaa-aaaaa-aaaaq-cai",
    infoScreensCount: BigInt(2),
  }),
  getUserProfile: async (): Promise<UserProfile | null> => ({
    name: "Guest User",
  }),
  getVisitCount: async () => BigInt(1234),
  incrementVisitCount: async () => undefined,
  initializeAccessControl: async () => undefined,
  isCallerAdmin: async () => false,
  logCookieConsent: async () => undefined,
  reorderCaffeineInfoScreens: async () => undefined,
  reorderWebLinks: async () => undefined,
  saveCallerUserProfile: async () => undefined,
  setFrontendCanisterId: async () => undefined,
  setSectionName: async () => undefined,
  setSectionOrder: async () => undefined,
  setSectionVisibility: async () => undefined,
  updateBackgroundConfig: async () => undefined,
  updateCaffeineInfo: async () => undefined,
  updateCaffeineInfoConfig: async () => undefined,
  updateHeadingConfig: async () => undefined,
};
