export const title = (pathname: string) => {
  const page = pathname.split("/").filter(Boolean).at(-1);
  return page ? `bashar | ${page}` : "bashar | home";
};
