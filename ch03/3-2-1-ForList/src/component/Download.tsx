import dl_icon from "../asset/img/dl.png";

export type DownloadProps = {
  slug: string;
};

const Download = ({ slug }: DownloadProps) => {
  return (
    <a href={`https://github.com/wikibook/${slug}`}>
      <img src={dl_icon} alt="Sample Download" />
    </a>
  );
};

export default Download;
