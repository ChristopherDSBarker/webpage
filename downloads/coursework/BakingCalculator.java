public class BakingCalculator {
	public static int bagsOfFlour(int cookieCount, int loafCount) {
		int PerBatchcookie = 48;
		int PerBatchloaf = 1;
		// or should apply int cookieCount && int loafCount
		double flourForCookies = 2.25;
		double flourForLoaf = 1.50;
		double cupPerPound = 3.333333;
		double poundsPerBag = 5;
		double Cflour = cookieCount * flourForCookies / PerBatchcookie;
		double Lflour = loafCount * flourForLoaf / PerBatchloaf;
		return (int) Math.ceil((Cflour + Lflour) / (cupPerPound * poundsPerBag));
	}

	public static int containersOfSalt(int cookieCount, int loafCount) {
		double cookieTeaspoon = 0.02083333;
		double loafTeaspoon = 0.125;
		double totalSalt = loafTeaspoon + cookieTeaspoon;
		double teaspoonPerOz = 1.0 / 6;
		double ozPerBag = 1.0 / 26;
		return (int) Math.ceil(totalSalt * teaspoonPerOz * ozPerBag);

	}

	public static int boxesOfBakingSoda(int cookieCount, int loafCount) {
		double bakingSodaCookie = 1 / 48;
		double bakingSodaLoaf = 1.0;
		double totalBakingSoda = bakingSodaLoaf + bakingSodaCookie;
		double teaspoonPerOz = 6.0;
		return (int) Math.ceil(totalBakingSoda / (cookieCount + loafCount) / teaspoonPerOz);
	}

	public static int bottlesOfVanilla(int cookieCount, int loafCount) {
		double vanillaCookie = 1.0 / 48.0;
		double vanillaLoaf = 1.0;
		double totalVanilla = (cookieCount * vanillaCookie) + (vanillaLoaf * loafCount);
		double teaspoonInliquidOz = 1.0 / 6.0;
		return (int) Math.ceil(totalVanilla * teaspoonInliquidOz);
	}

	public static int cartonsOfEggs(int cookieCount, int loafCount) {
		double eggCookie = 2.0 / 48;
		double eggLoaf = 1.0;
		double totalEgg = eggCookie * cookieCount + loafCount * eggLoaf;
		double dozenEgg = 1.0 / 12;
		return (int) Math.ceil(totalEgg * dozenEgg);
	}

	public static int bagsOfSugar(int cookieCount, int loafCount) {
		double sugarCookie = 1.50 / 48;
		double sugarLoaf = 0.75 / 1;
		double totalSugar = sugarCookie * cookieCount + loafCount * sugarLoaf;

		return (int) Math.ceil(totalSugar * 1/2 );
	}

	public static int packagesOfButter(int cookieCount, int loafCount) {
		double cookieButter = 1.0 / 48;
		double cookieLoaf = 0.333333;
		double cupPerPound = .50;
		double totalButter = cookieButter * cookieCount + loafCount * cookieLoaf;

		return (int) Math.ceil(totalButter * cupPerPound);
	}

	public static int bananas(int cookieCount, int loafCount) {
		double loafBananas = 3.0 / 1;
		return (int) Math.ceil(loafBananas * loafCount);
	}

	public static int bagsOfChocolateChips(int cookieCount, int loafCount) {
		double cookieCC = (2.50 / 48 );
		return (int) Math.ceil(cookieCC * cookieCount / 2);
	}

	public static double totalCost(int cookieCount, int loafCount) {
		double flourCost = 1.79 * bagsOfFlour(cookieCount, loafCount);
		double saltCost = 1.09 * containersOfSalt(cookieCount, loafCount);
		double bakingSodaCost = 1.09 * boxesOfBakingSoda(cookieCount, loafCount);
		double vanillaCost = 3.99 * bottlesOfVanilla(cookieCount, loafCount);
		double eggCost = 2.19 * cartonsOfEggs(cookieCount, loafCount);
		double sugarCost = 1.99 * bagsOfSugar(cookieCount, loafCount);
		double butterCost = 4.49 * packagesOfButter(cookieCount, loafCount);
		double bananaCost = 0.32 * bananas(cookieCount, loafCount);
		double CCCost = 3.29 * bagsOfChocolateChips(cookieCount, loafCount);
		return flourCost + saltCost + bakingSodaCost + vanillaCost + eggCost + sugarCost + butterCost + bananaCost + CCCost;
	}
}
