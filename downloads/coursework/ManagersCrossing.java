public class ManagersCrossing {
	public static boolean isMoveOkay(int boatBefore, int managerABefore, int managerBBefore, int managerCBefore,
			int engineerABefore, int engineerBBefore, int engineerCBefore, int boatAfter, int managerAAfter,
			int managerBAfter, int managerCAfter, int engineerAAfter, int engineerBAfter, int engineerCAfter) {

		// this ends step 1
		int peopleMoving = 0; // this is step 4
		if ((boatBefore != 1 && boatBefore != 2) || (boatAfter != 1 && boatAfter != 2)
				|| (managerABefore != 1 && managerABefore != 2) || (managerAAfter != 1 && managerAAfter != 2)
				|| (managerBBefore != 1 && managerBBefore != 2) || (managerBAfter != 1 && managerBAfter != 2)
				|| (managerCBefore != 1 && managerCBefore != 2) || (managerCAfter != 1 && managerCAfter != 2)
				|| (engineerABefore != 1 && engineerABefore != 2) || (engineerAAfter != 1 && engineerAAfter != 2)
				|| (engineerBBefore != 1 && engineerBBefore != 2) || (engineerBAfter != 1 && engineerBAfter != 2)
				|| (engineerCBefore != 1 && engineerCBefore != 2) || (engineerCAfter != 1 && engineerCAfter != 2)) {

			System.out.println("All positions must be 1 or 2!");
			return false;
		}
		// this is step 2
		if (boatAfter == boatBefore) {
			System.out.println("The boat must move!");
			return false;
		}

		// this is step 3
		if (managerABefore != managerAAfter) {
			if (boatBefore != managerABefore) {
				System.out.println("You may not move a person who is not with the boat!");
				return false;
			} else
				peopleMoving = peopleMoving + 1;
		}
		if (managerBBefore != managerBAfter) {
			if (boatBefore != managerBBefore) {
				System.out.println("You may not move a person who is not with the boat!");
				return false;
			} else
				peopleMoving = peopleMoving + 1;
		}
		if (managerCBefore != managerCAfter) {
			if (boatBefore != managerCBefore) {
				System.out.println("You may not move a person who is not with the boat!");
				return false;
			} else
				peopleMoving = peopleMoving + 1;
		}
		if (engineerABefore != engineerAAfter) {
			if (boatBefore != engineerABefore) {
				System.out.println("You may not move a person who is not with the boat!");
				return false;
			} else
				peopleMoving = peopleMoving + 1;
		}
		if (engineerBBefore != engineerBAfter) {
			if (boatBefore != engineerBBefore) {
				System.out.println("You may not move a person who is not with the boat!");
				return false;
			} else
				peopleMoving = peopleMoving + 1;
		}
		if (engineerCBefore != engineerCAfter) {
			if (boatBefore != engineerCBefore) {
				System.out.println("You may not move a person who is not with the boat!");
				return false;
			} else
				peopleMoving = peopleMoving + 1;
		}

		if (peopleMoving > 2 || peopleMoving == 0) { // step 4 about moving two people
			System.out.println("You must move one or two people!");
			return false;
		}

		// this is step 5
		if (managerBAfter != engineerBAfter) {
			if (managerAAfter == engineerBAfter) {
				System.out.println("Manager A would try to recruit someone!");
				return false;
			}
		}
		if (managerCAfter != engineerCAfter) {
			if (managerAAfter == engineerCAfter) {
				System.out.println("Manager A would try to recruit someone!");
				return false;
			}
		}
		if (managerCAfter != engineerCAfter) {
			if (managerBAfter == engineerCAfter) {
				System.out.println("Manager B would try to recruit someone!");
				return false;
			}
		}
		if (managerAAfter != engineerAAfter) {
			if (managerBAfter == engineerAAfter) {
				System.out.println("Manager B would try to recruit someone!");
				return false;
			}
			if (managerCAfter == engineerAAfter) {
				System.out.println("Manager C would try to recruit someone!");
				return false;
			}
		}
		if (managerBAfter != engineerBAfter) {
			if (managerCAfter == engineerBAfter) {
				System.out.println("Manager C would try to recruit someone!");
				return false;
			}
		}
		System.out.println("You solved the puzzle!");
		return true;
	}
}
