import java.awt.BorderLayout;
import java.awt.Color;
import java.awt.Dimension;
import java.awt.Graphics;
import java.awt.Graphics2D;
import java.awt.RenderingHints;
import java.awt.Toolkit;
import java.awt.event.MouseEvent;
import java.awt.event.MouseMotionListener;

import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JPanel;
import javax.swing.border.BevelBorder;

// Christopher Barker

public class StarsAndStripes {
	public static void drawFlag(int stars, int stripes, java.awt.Graphics g, int x, int y, int width, int height) {
		// Fill this in according to the assignment!
		// First, fill in the base rectangle.
		// a) Set the color to white
		// b) Draw the filled rectangle
		// Second, draw filled red rectangles (red stripes) across the width of the base
		// int stripeHeight; /* according to assignment */
		/* use % operator or / 2.0 */
		// Use a loop to draw the stripes.
		// Count your way through the stripes.
		// Maybe start at 0?
		// Use stripeHeight as a multiplier with a counter
		// which is constrained by numberOfRedStripes
		g.setColor(Color.white);
		g.fillRect(x, y, width, height);
		int stripeHeight = height / stripes;
		int numberOfRedStripes = (int) Math.ceil(stripes / 2.0);
		for (int i = 0; i < stripes; i++) {
			if (i % 2 == 0) {
				g.setColor(Color.red);
				g.fillRect(x, y + (i * stripeHeight), width, stripeHeight);
			}
		}

		// Next, draw starfield
		// Finally, draw stars
		// Determine the correct number of rows and cols
		// stars = rows * cols
		// Make sure to follow the constraints:
		// number of columns is greater than the number of rows
		// but less than two times the number of rows
		// Use a loop similar to primality testing
		// Once you find the correct combination,
		// draw the stars in the derived rectangular grid
		// pattern inside the starfield.
		// Use an outer loop to determine the grid pattern
		// Two additional inner loops can draw the stars
		// in the grid, inside the starfield.

		int starFieldHeight = stripeHeight * numberOfRedStripes;
		int starFieldWidth = starFieldHeight * width / height;
		g.setColor(Color.blue);
		g.fillRect(x, y, starFieldWidth, starFieldHeight);

		int rectangularGrid = starFieldHeight * starFieldWidth / 2;
		int cols = 2;
		while (cols < stars) {
			int rows = stars / cols;
			if (stars % cols == 0 && cols > rows) {
				if (cols > rows && cols < 2 * rows) {
					int size = 20;
					for (int r = 0; r < rows; r++) { // visit each row
						for (int c = 0; c < cols; c++) { // visit each col
							drawStar(g, x + c * size, y + r * size, size);

						}
					}
				}
			}
			cols = cols + 1;
		}

	}
	// public static boolean isPrime(int n) {
	// int d = 2; // smallest divisor that we care about
	// Then we can write a while loop:
	// while (/* there are more candidate divisors */) {
	// if n is divisible by the current candidate,
	// n must not be prime and we can exit
	// otherwise, advance divisor to next candidate

	// if we considered every candidate, d must be prime
	// (but make sure the 1 case works also)

	public static void drawStar(java.awt.Graphics g, int x, int y, int size) {

		g.setColor(Color.white);
		g.drawLine(x, y + size * 2 / 5, x + size * 4 / 5, y + size); // Point CD
		g.drawLine(x, y + size * 2 / 5, x + size, y + size * 2 / 5); // point CB
		g.drawLine(x + size, y + size * 2 / 5, x + size * 1 / 5, y + size); // AB
		g.drawLine(x + size / 2, y, x + size * 1 / 5, y + size); // AE
		g.drawLine(x + size / 2, y, x + size * 4 / 5, y + size);

		// Fill this in according to the assignment!
	}

	// Only alter the "drawFlag" part of the paintComponent
	// code to call it in different ways. You can also test
	// drawing multiple flags at once!
	public static void main(String[] args) {
		JFrame window = new JFrame("Graphics window");
		window.setLocationByPlatform(true);
		final JLabel coords = new JLabel(" ");
		@SuppressWarnings("serial")
		final JPanel panel = new JPanel() {

			protected void paintComponent(Graphics gx) {
				coords.setText(" ");
				Graphics2D g = (Graphics2D) gx;
				int width = getWidth();
				int height = getHeight();
				g.setBackground(Color.GREEN); // To make sure you cover the base rectangle!
				g.clearRect(0, 0, width, height);
				g.setRenderingHint(RenderingHints.KEY_ANTIALIASING, RenderingHints.VALUE_ANTIALIAS_ON);
				g.setColor(Color.BLACK);

				// You could alter this code to try different flags!
				drawFlag(15, 13, g, 0, 0, width / 2, height / 2); // upper left
				drawFlag(20, 14, g, width / 2, 0, width / 2, height / 2); // upper right
				drawFlag(24, 15, g, 0, height / 2, width / 2, height / 2); // lower left
				drawFlag(48, 16, g, width / 2, height / 2, width / 2, height / 2); // lower right
			}
		};
		panel.addMouseMotionListener(new MouseMotionListener() {

			@Override
			public void mouseDragged(MouseEvent e) {
				// TODO Auto-generated method stub

			}

			@Override
			public void mouseMoved(MouseEvent e) {
				coords.setText(e.getX() + ", " + e.getY());
			}

		});
		window.setLayout(new BorderLayout());
		Dimension d = Toolkit.getDefaultToolkit().getScreenSize();
		window.setSize(d.width / 2, d.height / 2);

		JPanel coordPanel = new JPanel();
		coordPanel.setLayout(new BorderLayout());
		coordPanel.setBorder(new BevelBorder(BevelBorder.LOWERED));
		window.add(coordPanel, BorderLayout.SOUTH);
		coordPanel.add(coords, BorderLayout.WEST);

		window.setBackground(Color.WHITE); // To make sure you cover the base rectangle!
		panel.setBackground(Color.BLACK);
		window.add(panel, BorderLayout.CENTER);
		// window.setContentPane(panel);
		window.setVisible(true);
		window.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
	}

}
