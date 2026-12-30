// One note per code line (blank and comment-only lines are skipped).
window.EXPLANATIONS = {
w1e1: `
Stores machine epsilon, the gap between 1.0 and the next larger double.
Adds half that gap to 1. It rounds back to 1, so this prints True.
Adds the full gap. The result is a new number, so this prints False.`,
w1e2: `
Loads NumPy under the short name np.
Chooses a large x, where the two square roots are nearly equal.
First square root.
Second square root.
Subtracts nearly equal numbers, which cancels significant digits.
The algebraically equal form that avoids subtraction.
A very close reference value for large x.
Prints the error of direct subtraction.
Prints the error of the stable formula.`,
w1e3: `
Loads the maths functions.
Defines term number n of the sine series.
Gives +1 for even n and -1 for odd n.
Sine uses only odd powers: 1, 3, 5 and so on.
Returns sign times x to that power, divided by its factorial.
Sets the point of evaluation.
Prints the first four terms to 6 decimals.`,
w1e4: `
Loads the maths functions.
Sets the point of evaluation.
Number of series terms to add.
Starts the running total at zero.
Loops once for each term.
Alternates the sign.
Picks the next odd power.
Adds the term to the total.
Gets the library value of sin(x).
Shows how many terms were used.
Shows the series value.
Shows the absolute error.`,
w1e5: `
Loads NumPy.
Loads the plotting library.
Iteration numbers 0 to 4.
Exact values, starting at 9.98 and growing 100 times per step.
Approximate values, starting at 10.0 with the same growth.
Absolute difference at each step.
Creates a 6 by 4 inch figure.
Plots errors on a log scale with red circles and lines.
Labels the horizontal axis.
Labels the vertical axis.
Adds a title.
Adds a faint grid.
Displays the plot.`,
w2e1: `
Defines the function.
Its positive root is the square root of 2.
Sets an interval that contains the root.
Repeats at most 20 times.
Takes the midpoint.
Checks for an exact root.
Stops the loop if one is found.
Tests for a sign change in the left half.
If so, the midpoint becomes the right end.
Otherwise the root is in the right half.
The midpoint becomes the left end.
Prints the latest estimate.`,
w2e2: `
Defines the function.
Its positive root is the square root of 2.
Defines bisection with a tolerance.
Starts the counter and a first estimate.
Repeats until f(m) is close enough to zero.
Takes the midpoint.
Keeps the left part if the sign changes there.
Otherwise keeps the right part.
Counts the iteration.
Returns the estimate and the count.
Defines false position with the same tolerance.
Starts the counter and a first estimate.
Uses the same stopping test as bisection.
Finds where the straight line between the ends crosses zero.
Keeps the left part if the sign changes there.
Otherwise keeps the right part.
Counts the iteration.
Returns the estimate and the count.
Runs and prints bisection.
Runs and prints false position.`,
w2e3: `
Defines the function.
The equation being solved is x^3 - x - 2 = 0.
Sets the two ends of the interval.
The midpoint is the average of the ends.
Prints the midpoint.`,
w3e1: `
Loads the maths functions.
Defines term number n of the cosine series.
Alternates between +1 and -1.
Cosine uses only even powers: 0, 2, 4 and so on.
Returns the signed power divided by its factorial.
Sets the point of evaluation.
Prints the first four terms.`,
w3e2: `
Loads the maths functions.
Sets the point of evaluation.
Number of series terms to add.
Starts the total at zero.
Loops once for each term.
Alternates the sign.
Picks the next odd power.
Adds the term.
Gets the library value of sin(x).
Shows the number of terms.
Shows the series value.
Shows the absolute error.`,
w4e1: `
Defines the i-th Lagrange basis polynomial at x.
Starts the product at 1.
Visits every data point.
Skips point i to avoid dividing by zero.
Multiplies in the factor for point j.
Returns the finished product.
Sets the x data points.
Evaluates the middle basis polynomial at 2.5.`,
w4e2: `
Loads the maths functions.
Defines linear interpolation between two points.
Starts at y0 and adds slope times distance.
Defines a Lagrange basis polynomial.
Starts the product at 1.
Visits every data point.
Multiplies in each factor except where j equals i.
Returns the basis value.
Sets three x points and their natural logs.
The point to estimate.
Linear estimate using the points 4 and 6.
Quadratic estimate: each y times its basis value, summed.
Prints the true value.
Prints the linear error.
Prints the quadratic error.`,
w5e1: `
Defines the function x cubed.
Defines its exact derivative.
The point where the slope is wanted.
The step size.
Forward difference estimate of the slope.
Shows the step size.
Shows the estimate.
Shows the exact value.
Shows the absolute error.`,
w5e2: `
Defines the function x cubed.
Defines a central difference helper.
Takes the difference across both sides and divides by 2h.
Sets the point and the step.
Prints the estimate.
Prints the exact derivative.`,
w6e1: `
Loads NumPy.
The coefficient matrix.
The right-hand side.
Solves A x = b.
Prints the solution.
Prints the size of A x - b, which should be near zero.`,
w6e2: `
Defines back substitution for an upper triangular system.
Gets the number of unknowns.
Creates a solution list of zeros.
Works from the last row up to the first.
Starts with that row's right-hand side.
Visits the unknowns already solved.
Subtracts their contribution.
Divides by the diagonal entry.
Returns the solution.
Sets the matrix and right-hand side.
Solves and prints.`,
w7e1: `
Loads the maths functions.
The differential equation dy/dt = -2y.
Initial value, start time and end time.
Step size.
Number of steps.
Repeats for each step.
Euler update of y, then advances time.
Shows the step size.
Shows the Euler result.
Shows the exact value, e to the -2.
Shows the absolute error.`,
w7e2: `
Loads the maths functions.
The differential equation dy/dt = -2y.
Defines Euler's method.
Sets the initial value and time.
Steps to t = 1, using the slope at the start of each step.
Returns the final value.
Defines modified Euler.
Sets the initial value and time.
Repeats for each step.
Finds the slope at the start and at a predicted end.
Uses the average slope, then advances time.
Returns the final value.
Sets the step size.
Prints the Euler result.
Prints the modified Euler result.
Prints the exact value.`,
w8e1: `
The differential equation dy/dt = t + y.
Defines one RK4 step.
Slope at the start.
First slope estimate at the midpoint.
Improved midpoint slope.
Slope at the end.
Weighted average of the slopes; the weights total 6.
Takes one step of 0.1 from t = 0, y = 1.`,
w8e2: `
Loads the maths functions.
The differential equation dy/dt = -2y.
Defines Euler's method.
Sets the initial value and time.
Takes Euler steps to t = 1.
Returns the final value.
Defines RK4.
Sets the initial value and time.
Repeats for each step.
Finds the start slope and first midpoint slope.
Finds the second midpoint slope and end slope.
Applies the weighted average, then advances time.
Returns the final value.
Uses a large step.
Prints the Euler result.
Prints the RK4 result.
Prints the exact value.`,
w9e1: `
Loads the maths functions.
Defines the trapezoidal rule.
Finds the width and adds the two end values.
Adds each interior value twice.
Scales by h/2.
Defines Simpson's rule.
Finds the width and adds the two end values.
Visits the interior points.
Weights odd points by 4 and even points by 2.
Scales by h/3.
Integrates e^x from 0 to 1 with 4 intervals.
Prints the trapezoidal result.
Prints the Simpson result.
Prints the exact value, e - 1.`,
w9e2: `
Loads the maths functions.
Defines Simpson's rule.
Finds the width and adds the two end values.
Visits the interior points.
Weights odd points by 4 and even points by 2.
Scales by h/3.
Chooses e^x on 0 to 1.
Number of intervals, which must be even.
Computes the approximation.
Shows the number of intervals.
Shows the result.
Shows the absolute error.`,
w10e1: `
Loads the maths functions.
Defines two-point Gauss-Legendre on -1 to 1.
The two nodes, plus and minus 1 over root 3.
Both weights equal 1.
Returns the weighted sum of function values.
Integrates x squared.
Prints its exact value, 2/3.
Integrates x cubed.
Prints its exact value, 0.`,
w10e2: `
Loads the maths functions.
Defines three-point Gauss-Legendre on -1 to 1.
The three nodes.
Their weights, in the same order.
Returns the weighted sum.
Defines Simpson's rule.
Finds the width and adds the two end values.
Visits the interior points.
Weights odd points by 4 and even points by 2.
Scales by h/3.
Uses e^x as the integrand.
Prints the Gauss result.
Prints Simpson with 4 intervals.
Prints the exact value, e - 1/e.`
};
