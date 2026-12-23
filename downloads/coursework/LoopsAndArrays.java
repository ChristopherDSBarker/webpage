//import java.util.*; //used to test with main method
public class LoopsAndArrays {
	public static void analyzeArray(int[] a) {
		int smallestPositiveValue = a[0];
		for (int i = 0; i < a.length; i++) {
			if (a[i] > 0 || smallestPositiveValue < 0) { //
				if (a[i] < smallestPositiveValue || smallestPositiveValue < 0) {
					smallestPositiveValue = a[i];
				}
			}
		}
		System.out.println("Smallest positive value:" + smallestPositiveValue);
		int count = 0;
		for (int i = 0; i < a.length; i++) {
			if (isPrime(a[i])) {
				count++;
			}
		}
		System.out.println("Prime count:" + count);
		int squarePlusOne = 0;
		for  (int i = 0; i < a.length; i++) {
			for  (int j = 0; a[i] > j; j++) {
				if (j * j + 1 == a[i]) {
					squarePlusOne++;
				}
			}
		}
		if (squarePlusOne > 0) {
			System.out.println ("Contains a square plus one: yes"  );
		} else {
			System.out.println ("Contains a square plus one: no"  );
		}
		containsFactors(a);

//		int [] b = new int [a.length];
//		for (int i = 1; i < a.length - 1; i++) {
//			b[0] = a[2 - 1] * a[2] * a[2 + 1]; // this gets me right answer in element 2 for [] b
//			b[i] = a[i - 1] * a[i] * a[i + 1];
//		}
//		b[0] = a[0] * a[0 + 1];
//		b[a.length - 1] = a[a.length - 1] * a[a.length - 2];
//		System.out.println("b: " + Arrays.toString(b)); // to compare what is happening in the array
//		System.out.println("a: " + Arrays.toString(a));



	}











	// other methods
//	 public static void main(String[] args) { //to check numbers
//		 int[] a = {13,2,20,-32, 3};
//		 analyzeArray(a);
//
//	}
	public static boolean isPrime(int n) {
		if (n <= 1) {
			return false;
		}
		for (int d = 2; d < n; d = d + 1) {
			if (n % d == 0) {
				return false;
			}
		}
		return true;
	}
	public static int sum(int[] b) {
		  int total = 0;
		  for (int i = 0; i < b.length; i++) {
		    total = total + b[i];
		  }
		  return total;
		}
	public static boolean containsFactors(int[] a) {
		int s = sum (a);
		for (int k = 0; k < a.length; k++) {
			for (int j = k + 1; j < a.length; j++) {
				if (a[k] * a[j] == s) {
					System.out.println ("Two elements with product equal to array sum:" +  a[k] + " and " + a[j]);
					return true;
				}
			}
		}
		System.out.println ("Two elements with product equal to array sum: no");
		return false;
	}
}
