type BreadcrumbProps = {
  current: string;
  currentHref: string;
};

export default function Breadcrumb({ current, currentHref }: BreadcrumbProps) {
  return (
    <div className="bread-list">
      <img src="/images/home.svg" alt="" /><a href="index.html">ホーム</a><img src="/images/right-arrow.svg" alt="" /><a href={currentHref}>{current}</a>
    </div>
  );
}
