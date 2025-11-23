const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];

const usersNew = users.map(function(user){
	if (user.points > 100) {
		return {
		fullName : `${user.firstName} ${user.lastName}`,
		membershipStatus : "Premium"
	}
	}
	else {
		return {
		fullName : `${user.firstName} ${user.lastName}`,
		membershipStatus : "Standard"
	}
	}
});