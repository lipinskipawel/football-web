type Props = {
  username: string;
  background: string;
};

const GamePlayer = ({ username, background }: Props) => {
  return (
    <>
      <div style={{ backgroundColor: background }}>Player {username}</div>
    </>
  );
};

export default GamePlayer;
