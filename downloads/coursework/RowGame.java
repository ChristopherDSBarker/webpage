import java.util.Scanner;
public class RowGame {
	public static int promptNumberReadLine (Scanner s, String prompt, int max) {
		String line;
		System.out.print(prompt);
		line = s.nextLine();
		System.out.println(line);
		int [] game = new int [max];
		for (int n = 0; n < max; n++) {
			if (n > 1 && n < 40) {
				return n;
			} else System.out.println("That was not a valid number! Please try again");
		}
		return 0; // eclipse set this to return something (this is a filler to not get a red prompt method)
	}

//	public static String rowToString (int[] game ) {
		/* System.out.println(X, please enter your move (1-8): (going to need this later) */
		// int g[] = {0,0,0,0,0,0,0,0,0,0}; // what the array should start as
//		int O = 2;
//		int X = 1;
//		int dot = 0;
		// int startGame = a[0];
		/*int blockedSpace = -; (no idea for this one) */
//			for (int i = 0; i < 9; i++) {
//				if (a[i] = 0) {
//
//				}
//			}
//	}


//	public static int winner (int[] game) {
//		boolean won = false; // Have we won yet?
//	while (!won) {
//		System.out.println("Please enter a guess ("+count+" digits in the range 1-"+range+")");
//		if (s.hasNextInt()) {
//			int guess = s.nextInt();
//			int[] digits = intToCode(guess, range, count);
//			if (digits != null) {
//				System.out.println(countPerfect(a, digits));
//
//			} else {
//				System.out.println("");
//			}
//		} else {
//			System.out.println("");
//		}
//		s.nextLine();
//	}
//	}
//
//	public static boolean makeMove (int[] game, int player, int position) {
//
//	}
//
	public static void main (String[] args) {
		Scanner in = new Scanner(System.in);
		promptNumberReadLine(in, "Please enter the number of spaces for the game (1 - 40):", 40);
	}

}
