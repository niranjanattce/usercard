type UserCardProps = {
  name: string;
  image: string;
};

function UserCard({name,image,}: UserCardProps) {
  return (
    <div className="card">
      <img src={image} alt={name} width="100" />
      <h2>{name}</h2>
      <p>its an pokemon</p>
    </div>
  );
}

export default UserCard;