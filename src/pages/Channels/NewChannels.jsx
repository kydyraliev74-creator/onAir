import ChannelsCard from "../../ui/ChannelsCard";
import style from "./NewChannels.module.scss";

const NewChannels = ({ variant = "preview" }) => {
  return (
    <section className={style.newChannels}>
      <ChannelsCard variant={variant} />
    </section>
  );
};

export default NewChannels;
