import "./Player.css";

type Props = {
  nickname: string;
  onClickCallback: (nickname: string) => void;
};

const Player = ({ nickname, onClickCallback }: Props) => {
  return (
    <div className="player" onClick={() => onClickCallback(nickname)}>
      <div>{nickname}</div>
    </div>
  );
};

export default Player;
