window.EXERCISES = {
  week1: {
    title: "Week 1: Errors in numerical computations",
    items: [
      {
        id: "w1e1",
        title: "1. Predict the output",
        type: "predict",
        desc: "Read the code. Guess what prints before you run it.",
        code: `eps = 2.220446049250313e-16
print("1 + eps/2 == 1 ?", 1.0 + eps/2 == 1.0)
print("1 + eps   == 1 ?", 1.0 + eps == 1.0)
`,
        predictPrompt: "Will 1 + eps/2 equal 1? (yes/no)",
        hints: ["Machine epsilon is the smallest value where 1 + eps != 1.", "eps/2 is too small to change the float."],
        solution: `eps = 2.220446049250313e-16
print("1 + eps/2 == 1 ?", 1.0 + eps/2 == 1.0)
print("1 + eps   == 1 ?", 1.0 + eps == 1.0)
`,
        needsPlot: false
      },
      {
        id: "w1e2",
        title: "2. Fix the bug: catastrophic cancellation",
        type: "fix",
        desc: "The direct subtraction loses precision. Fix it to use the stable formula.",
        code: `import numpy as np
x = 1e8
a = np.sqrt(x + 1)
b = np.sqrt(x)
direct = a - b                      # BUG: loses precision
improved = 1.0 / (a + b)            # stable
true_val = 0.5 / np.sqrt(x)
print("direct:  ", direct)
print("improved:", improved)
print("true:    ", true_val)
`,
        hints: ["The bug is on the 'direct' line. It is already computed; compare errors.", "Try printing abs(direct-true_val) vs abs(improved-true_val)."],
        solution: `import numpy as np
x = 1e8
a = np.sqrt(x + 1)
b = np.sqrt(x)
direct = a - b
improved = 1.0 / (a + b)
true_val = 0.5 / np.sqrt(x)
print("direct error:  ", abs(direct - true_val))
print("improved error:", abs(improved - true_val))
`,
        needsPlot: false
      },
      {
        id: "w1e3",
        title: "3. Fill the gap: Maclaurin term",
        type: "fill",
        desc: "Fill the blank so the sin series alternates signs.",
        code: `import math
def sin_term(x, n):
    # n-th term of sin(x) Maclaurin series
    sign = ____          # fill: (-1)**n
    exp = 2*n + 1
    return sign * x**exp / math.factorial(exp)

x = 0.5
print([round(sin_term(x, n), 6) for n in range(4)])
`,
        hints: ["The signs go +, -, +, -.", "Use (-1)**n."],
        solution: `import math
def sin_term(x, n):
    sign = (-1)**n
    exp = 2*n + 1
    return sign * x**exp / math.factorial(exp)

x = 0.5
print([round(sin_term(x, n), 6) for n in range(4)])
`,
        needsPlot: false
      },
      {
        id: "w1e4",
        title: "4. Slider: number of Maclaurin terms",
        type: "slider",
        desc: "Move the slider to change terms. Watch the error shrink.",
        code: `import math
x = 0.5
terms = 3   # change with slider
approx = 0.0
for n in range(terms):
    sign = (-1)**n
    exp = 2*n + 1
    approx += sign * x**exp / math.factorial(exp)
true = math.sin(x)
print("terms:", terms)
print("approx:", round(approx, 8))
print("error: ", abs(true-approx))
`,
        params: [{ name: "terms", min: 1, max: 8, step: 1, default: 3 }],
        hints: ["More terms usually means smaller error (for small x)."],
        solution: `import math
x = 0.5
terms = 5
approx = 0.0
for n in range(terms):
    sign = (-1)**n
    exp = 2*n + 1
    approx += sign * x**exp / math.factorial(exp)
true = math.sin(x)
print("terms:", terms)
print("approx:", round(approx, 8))
print("error: ", abs(true-approx))
`,
        needsPlot: false
      },
      {
        id: "w1e5",
        title: "5. Plot: error growth",
        type: "predict",
        desc: "Run to see how absolute error grows in Y_{n+1}=100 Y_n.",
        code: `import numpy as np
import matplotlib.pyplot as plt
n_vals = np.arange(5)
exact_arr  = [9.98 * (100**n) for n in n_vals]
approx_arr = [10.0 * (100**n) for n in n_vals]
abs_errors = [abs(a - e) for a, e in zip(approx_arr, exact_arr)]
plt.figure(figsize=(6,4))
plt.semilogy(n_vals, abs_errors, 'ro-')
plt.xlabel('Iteration n')
plt.ylabel('Absolute error (log)')
plt.title('Error accumulation')
plt.grid(True, alpha=0.3)
plt.show()
`,
        predictPrompt: "Will the error grow or shrink? (grow/shrink)",
        hints: ["The recurrence multiplies by 100 each step."],
        solution: `import numpy as np
import matplotlib.pyplot as plt
n_vals = np.arange(5)
exact_arr  = [9.98 * (100**n) for n in n_vals]
approx_arr = [10.0 * (100**n) for n in n_vals]
abs_errors = [abs(a - e) for a, e in zip(approx_arr, exact_arr)]
plt.figure(figsize=(6,4))
plt.semilogy(n_vals, abs_errors, 'ro-')
plt.xlabel('Iteration n')
plt.ylabel('Absolute error (log)')
plt.title('Error accumulation')
plt.grid(True, alpha=0.3)
plt.show()
`,
        needsPlot: true
      }
    ]
  },
  week2: {
    title: "Week 2: Root finding in one dimension",
    items: [
      {
        id: "w2e1",
        title: "1. Fix the bug: bisection never converges",
        type: "fix",
        desc: "This bisection loop never updates the interval. Fix it.",
        code: `def f(x):
    return x*x - 2

a, b = 1.0, 2.0
for i in range(20):
    m = (a + b) / 2
    if f(m) == 0:
        break
    # BUG: interval not updated
    # if f(a)*f(m) < 0: b = m else: a = m
print("root approx:", m)
`,
        hints: ["Update a or b based on the sign of f(m).", "If f(a)*f(m) < 0, root is in [a,m], so b=m."],
        solution: `def f(x):
    return x*x - 2

a, b = 1.0, 2.0
for i in range(20):
    m = (a + b) / 2
    if f(m) == 0:
        break
    if f(a)*f(m) < 0:
        b = m
    else:
        a = m
print("root approx:", m)
`,
        needsPlot: false
      },
      {
        id: "w2e2",
        title: "2. Race: bisection vs false position",
        type: "race",
        desc: "Run both methods. Compare iterations to reach tolerance.",
        code: `def f(x):
    return x*x - 2

def bisect(a,b,tol=1e-8):
    it=0; m=a
    while abs(f(m)) > tol:
        m=(a+b)/2
        if f(a)*f(m)<0: b=m
        else: a=m
        it+=1
    return m, it

def falsepos(a,b,tol=1e-8):
    it=0; m=a
    while abs(f(m)) > tol:
        m = a - f(a)*(b-a)/(f(b)-f(a))
        if f(a)*f(m)<0: b=m
        else: a=m
        it+=1
    return m, it

print("bisection:", bisect(1.0,2.0))
print("falsepos: ", falsepos(1.0,2.0))
`,
        hints: ["False position often needs fewer iterations for this function."],
        solution: `def f(x):
    return x*x - 2

def bisect(a,b,tol=1e-8):
    it=0
    while b-a > tol:
        m=(a+b)/2
        if f(a)*f(m)<0: b=m
        else: a=m
        it+=1
    return (a+b)/2, it

def falsepos(a,b,tol=1e-8):
    it=0
    while b-a > tol:
        m = a - f(a)*(b-a)/(f(b)-f(a))
        if f(a)*f(m)<0: b=m
        else: a=m
        it+=1
    return (a+b)/2, it

print("bisection:", bisect(1.0,2.0))
print("falsepos: ", falsepos(1.0,2.0))
`,
        needsPlot: false
      },
      {
        id: "w2e3",
        title: "3. Fill the gap: bisection midpoint",
        type: "fill",
        desc: "Fill the midpoint formula.",
        code: `def f(x):
    return x**3 - x - 2

a, b = 1.0, 2.0
m = ____   # fill midpoint
print("midpoint:", m)
`,
        hints: ["Midpoint of a and b."],
        solution: `def f(x):
    return x**3 - x - 2

a, b = 1.0, 2.0
m = (a + b) / 2
print("midpoint:", m)
`,
        needsPlot: false
      }
    ]
  },
  week3: {
    title: "Week 3: Series expansions",
    items: [
      {
        id: "w3e1",
        title: "1. Fill the gap: cos Maclaurin term",
        type: "fill",
        desc: "Fill the sign so the cos series alternates.",
        code: `import math
def cos_term(x, n):
    sign = ____          # fill: (-1)**n
    exp = 2*n
    return sign * x**exp / math.factorial(exp)

x = 0.5
print([round(cos_term(x, n), 6) for n in range(4)])
`,
        hints: ["cos series: 1 - x^2/2! + x^4/4! - ...", "Signs alternate starting +."],
        solution: `import math
def cos_term(x, n):
    sign = (-1)**n
    exp = 2*n
    return sign * x**exp / math.factorial(exp)

x = 0.5
print([round(cos_term(x, n), 6) for n in range(4)])
`,
        needsPlot: false
      },
      {
        id: "w3e2",
        title: "2. Slider: Maclaurin terms for sin",
        type: "slider",
        desc: "Move the slider. Watch the error shrink.",
        code: `import math
x = 0.5
terms = 4   # change with slider
approx = 0.0
for n in range(terms):
    sign = (-1)**n
    exp = 2*n + 1
    approx += sign * x**exp / math.factorial(exp)
true = math.sin(x)
print("terms:", terms)
print("approx:", round(approx, 8))
print("error: ", abs(true-approx))
`,
        params: [{ name: "terms", min: 1, max: 8, step: 1, default: 4 }],
        hints: ["For small x, more terms means smaller error."],
        solution: `import math
x = 0.5
terms = 6
approx = 0.0
for n in range(terms):
    sign = (-1)**n
    exp = 2*n + 1
    approx += sign * x**exp / math.factorial(exp)
true = math.sin(x)
print("terms:", terms)
print("approx:", round(approx, 8))
print("error: ", abs(true-approx))
`,
        needsPlot: false
      }
    ]
  },
  week4: {
    title: "Week 4: Interpolation",
    items: [
      {
        id: "w4e1",
        title: "1. Fill the gap: Lagrange basis",
        type: "fill",
        desc: "Fill the Lagrange basis factor.",
        code: `def lagrange_basis(x_points, i, x):
    result = 1.0
    for j in range(len(x_points)):
        if j != i:
            result *= ____   # (x - x_points[j]) / (x_points[i] - x_points[j])
    return result

pts = [1.0, 2.0, 3.0]
print(round(lagrange_basis(pts, 1, 2.5), 4))
`,
        hints: ["Each factor uses x and two nodes.", "Denominator uses node i and node j."],
        solution: `def lagrange_basis(x_points, i, x):
    result = 1.0
    for j in range(len(x_points)):
        if j != i:
            result *= (x - x_points[j]) / (x_points[i] - x_points[j])
    return result

pts = [1.0, 2.0, 3.0]
print(round(lagrange_basis(pts, 1, 2.5), 4))
`,
        needsPlot: false
      },
      {
        id: "w4e2",
        title: "2. Predict: linear vs quadratic error",
        type: "predict",
        desc: "Run to compare interpolation errors for ln(5.3).",
        code: `import math
def lin(x0,y0,x1,y1,x):
    return y0 + (y1-y0)*(x-x0)/(x1-x0)
def L(i,xs,x):
    r=1.0
    for j in range(len(xs)):
        if j!=i: r*=(x-xs[j])/(xs[i]-xs[j])
    return r
xs=[4,5,6]; ys=[math.log(v) for v in xs]
x=5.3
l=lin(4,math.log(4),6,math.log(6),x)
q=sum(ys[i]*L(i,xs,x) for i in range(3))
print("true:", round(math.log(x),4))
print("linear err:", round(abs(math.log(x)-l),4))
print("quad err:  ", round(abs(math.log(x)-q),4))
`,
        predictPrompt: "Which has smaller error? (linear/quadratic)",
        hints: ["More points usually give better fit here."],
        solution: `import math
def lin(x0,y0,x1,y1,x):
    return y0 + (y1-y0)*(x-x0)/(x1-x0)
def L(i,xs,x):
    r=1.0
    for j in range(len(xs)):
        if j!=i: r*=(x-xs[j])/(xs[i]-xs[j])
    return r
xs=[4,5,6]; ys=[math.log(v) for v in xs]
x=5.3
l=lin(4,math.log(4),6,math.log(6),x)
q=sum(ys[i]*L(i,xs,x) for i in range(3))
print("true:", round(math.log(x),4))
print("linear err:", round(abs(math.log(x)-l),4))
print("quad err:  ", round(abs(math.log(x)-q),4))
`,
        needsPlot: false
      }
    ]
  },
  week5: {
    title: "Week 5: Finite differences",
    items: [
      {
        id: "w5e1",
        title: "1. Slider: step size h",
        type: "slider",
        desc: "Move h. Watch the derivative error change.",
        code: `def f(x): return x**3
def df(x): return 3*x**2
x = 2.0
h = 0.1   # change with slider
fd = (f(x+h)-f(x))/h
print("h:", h)
print("approx:", fd)
print("exact: ", df(x))
print("error: ", abs(fd-df(x)))
`,
        params: [{ name: "h", min: 0.001, max: 0.5, step: 0.001, default: 0.1 }],
        hints: ["Too small h can cause round-off error."],
        solution: `def f(x): return x**3
def df(x): return 3*x**2
x = 2.0
h = 0.01
fd = (f(x+h)-f(x))/h
print("h:", h)
print("approx:", fd)
print("exact: ", df(x))
print("error: ", abs(fd-df(x)))
`,
        needsPlot: false
      },
      {
        id: "w5e2",
        title: "2. Fix: central difference formula",
        type: "fix",
        desc: "The central difference formula is wrong. Fix it.",
        code: `def f(x): return x**3
def central(f, x, h):
    return (f(x+h)-f(x))/(2*h)   # BUG
x = 2.0; h = 0.1
print("approx:", central(f, x, h))
print("exact: ", 3*x*x)
`,
        hints: ["Central difference uses f(x+h) and f(x-h).", "Divide by 2h."],
        solution: `def f(x): return x**3
def central(f, x, h):
    return (f(x+h)-f(x-h))/(2*h)
x = 2.0; h = 0.1
print("approx:", central(f, x, h))
print("exact: ", 3*x*x)
`,
        needsPlot: false
      }
    ]
  },
  week6: {
    title: "Week 6: Linear equations",
    items: [
      {
        id: "w6e1",
        title: "1. Predict: solve 2x2 system",
        type: "predict",
        desc: "Run to solve the linear system.",
        code: `import numpy as np
A = np.array([[2.,1.],[1.,3.]])
b = np.array([5.,7.])
x = np.linalg.solve(A, b)
print("x:", x)
print("residual:", round(float(np.linalg.norm(A@x-b)), 6))
`,
        predictPrompt: "What is x? (e.g. [1,2])",
        hints: ["Solve 2x+y=5, x+3y=7."],
        solution: `import numpy as np
A = np.array([[2.,1.],[1.,3.]])
b = np.array([5.,7.])
x = np.linalg.solve(A, b)
print("x:", x)
print("residual:", round(float(np.linalg.norm(A@x-b)), 6))
`,
        needsPlot: false
      },
      {
        id: "w6e2",
        title: "2. Fill the gap: back substitution",
        type: "fill",
        desc: "Fill the last division in back substitution.",
        code: `def back_sub(U, y):
    n = len(y)
    x = [0.0]*n
    for i in range(n-1, -1, -1):
        s = y[i]
        for j in range(i+1, n):
            s -= U[i][j]*x[j]
        x[i] = ____   # s / U[i][i]
    return x

U = [[2,1],[0,3]]; y = [5,6]
print(back_sub(U, y))
`,
        hints: ["Divide the remainder by the diagonal."],
        solution: `def back_sub(U, y):
    n = len(y)
    x = [0.0]*n
    for i in range(n-1, -1, -1):
        s = y[i]
        for j in range(i+1, n):
            s -= U[i][j]*x[j]
        x[i] = s / U[i][i]
    return x

U = [[2,1],[0,3]]; y = [5,6]
print(back_sub(U, y))
`,
        needsPlot: false
      }
    ]
  },
  week7: {
    title: "Week 7: Differential equations I",
    items: [
      {
        id: "w7e1",
        title: "1. Slider: Euler step size",
        type: "slider",
        desc: "Move h. Watch Euler error change.",
        code: `import math
def f(t, y): return -2*y
y = 1.0; t = 0.0; T = 1.0
h = 0.1   # change with slider
n = int(T/h)
for _ in range(n):
    y += h*f(t, y); t += h
print("h:", h)
print("Euler:", round(y, 6))
print("exact:", round(math.exp(-2), 6))
print("error:", round(abs(y-math.exp(-2)), 6))
`,
        params: [{ name: "h", min: 0.01, max: 0.5, step: 0.01, default: 0.1 }],
        hints: ["Smaller h reduces truncation error."],
        solution: `import math
def f(t, y): return -2*y
y = 1.0; t = 0.0; T = 1.0
h = 0.05
n = int(T/h)
for _ in range(n):
    y += h*f(t, y); t += h
print("h:", h)
print("Euler:", round(y, 6))
print("exact:", round(math.exp(-2), 6))
print("error:", round(abs(y-math.exp(-2)), 6))
`,
        needsPlot: false
      },
      {
        id: "w7e2",
        title: "2. Race: Euler vs modified Euler",
        type: "race",
        desc: "Run both methods. Compare errors.",
        code: `import math
def f(t, y): return -2*y
def euler(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)): y+=h*f(t,y); t+=h
    return y
def mod_euler(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)):
        k1=f(t,y); k2=f(t+h,y+h*k1)
        y+=h*(k1+k2)/2; t+=h
    return y
h=0.1
print("euler:   ", round(euler(h),6))
print("mod euler:", round(mod_euler(h),6))
print("exact:    ", round(math.exp(-2),6))
`,
        hints: ["Modified Euler uses a predictor-corrector step."],
        solution: `import math
def f(t, y): return -2*y
def euler(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)): y+=h*f(t,y); t+=h
    return y
def mod_euler(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)):
        k1=f(t,y); k2=f(t+h,y+h*k1)
        y+=h*(k1+k2)/2; t+=h
    return y
h=0.1
print("euler:   ", round(euler(h),6))
print("mod euler:", round(mod_euler(h),6))
print("exact:    ", round(math.exp(-2),6))
`,
        needsPlot: false
      }
    ]
  },
  week8: {
    title: "Week 8: Runge-Kutta methods",
    items: [
      {
        id: "w8e1",
        title: "1. Fill the gap: RK4 final update",
        type: "fill",
        desc: "Fill the denominator in the RK4 update.",
        code: `def f(t, y): return t + y
def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h/2, y + h*k1/2)
    k3 = f(t + h/2, y + h*k2/2)
    k4 = f(t + h, y + h*k3)
    return y + h*(k1 + 2*k2 + 2*k3 + k4)/____

print(round(rk4_step(f, 0, 1, 0.1), 6))
`,
        hints: ["RK4 weights sum to 6."],
        solution: `def f(t, y): return t + y
def rk4_step(f, t, y, h):
    k1 = f(t, y)
    k2 = f(t + h/2, y + h*k1/2)
    k3 = f(t + h/2, y + h*k2/2)
    k4 = f(t + h, y + h*k3)
    return y + h*(k1 + 2*k2 + 2*k3 + k4)/6

print(round(rk4_step(f, 0, 1, 0.1), 6))
`,
        needsPlot: false
      },
      {
        id: "w8e2",
        title: "2. Predict: RK4 vs Euler for large h",
        type: "predict",
        desc: "Run to compare RK4 and Euler with h=0.5.",
        code: `import math
def f(t, y): return -2*y
def euler(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)): y+=h*f(t,y); t+=h
    return y
def rk4(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)):
        k1=f(t,y); k2=f(t+h/2,y+h*k1/2)
        k3=f(t+h/2,y+h*k2/2); k4=f(t+h,y+h*k3)
        y+=h*(k1+2*k2+2*k3+k4)/6; t+=h
    return y
h=0.5
print("euler:", round(euler(h),4))
print("rk4:  ", round(rk4(h),4))
print("exact:", round(math.exp(-2),4))
`,
        predictPrompt: "Which is closer to exact? (euler/rk4)",
        hints: ["RK4 is higher order."],
        solution: `import math
def f(t, y): return -2*y
def euler(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)): y+=h*f(t,y); t+=h
    return y
def rk4(h):
    y=1.0; t=0.0
    for _ in range(int(1/h)):
        k1=f(t,y); k2=f(t+h/2,y+h*k1/2)
        k3=f(t+h/2,y+h*k2/2); k4=f(t+h,y+h*k3)
        y+=h*(k1+2*k2+2*k3+k4)/6; t+=h
    return y
h=0.5
print("euler:", round(euler(h),4))
print("rk4:  ", round(rk4(h),4))
print("exact:", round(math.exp(-2),4))
`,
        needsPlot: false
      }
    ]
  },
  week9: {
    title: "Week 9: Numerical integration",
    items: [
      {
        id: "w9e1",
        title: "1. Race: trapezoidal vs Simpson",
        type: "race",
        desc: "Run both rules. Compare errors.",
        code: `import math
def trap(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n): s+=2*f(a+i*h)
    return s*h/2
def simp(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n):
        s += (4 if i%2 else 2)*f(a+i*h)
    return s*h/3
f=math.exp; a,b,n=0,1,4
print("trap:", round(trap(f,a,b,n),6))
print("simp:", round(simp(f,a,b,n),6))
print("exact:", round(math.e-1,6))
`,
        hints: ["Simpson is usually more accurate for smooth functions."],
        solution: `import math
def trap(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n): s+=2*f(a+i*h)
    return s*h/2
def simp(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n):
        s += (4 if i%2 else 2)*f(a+i*h)
    return s*h/3
f=math.exp; a,b,n=0,1,4
print("trap:", round(trap(f,a,b,n),6))
print("simp:", round(simp(f,a,b,n),6))
print("exact:", round(math.e-1,6))
`,
        needsPlot: false
      },
      {
        id: "w9e2",
        title: "2. Slider: Simpson intervals",
        type: "slider",
        desc: "Move n (even). Watch error change.",
        code: `import math
def simp(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n):
        s += (4 if i%2 else 2)*f(a+i*h)
    return s*h/3
f=math.exp; a,b=0,1
n=4   # change with slider (even)
val=simp(f,a,b,n)
print("n:", n)
print("approx:", round(val,8))
print("error: ", round(abs(val-(math.e-1)),8))
`,
        params: [{ name: "n", min: 2, max: 20, step: 2, default: 4 }],
        hints: ["n must be even for Simpson's 1/3 rule."],
        solution: `import math
def simp(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n):
        s += (4 if i%2 else 2)*f(a+i*h)
    return s*h/3
f=math.exp; a,b=0,1
n=10
val=simp(f,a,b,n)
print("n:", n)
print("approx:", round(val,8))
print("error: ", round(abs(val-(math.e-1)),8))
`,
        needsPlot: false
      }
    ]
  },
  week10: {
    title: "Week 10: Gaussian quadrature",
    items: [
      {
        id: "w10e1",
        title: "1. Predict: Gauss-Legendre n=2",
        type: "predict",
        desc: "Run to see Gauss-Legendre n=2 on x^2 and x^3.",
        code: `import math
def gauss2(f):
    x=[-1/math.sqrt(3), 1/math.sqrt(3)]
    w=[1.0,1.0]
    return sum(w[i]*f(x[i]) for i in range(2))
print("gauss2(x^2):", round(gauss2(lambda x: x*x),6))
print("exact x^2:  ", round(2/3,6))
print("gauss2(x^3):", round(gauss2(lambda x: x**3),6))
print("exact x^3:  ", 0)
`,
        predictPrompt: "Is gauss2 exact for x^3? (yes/no)",
        hints: ["Gauss-Legendre n=2 is exact up to degree 3."],
        solution: `import math
def gauss2(f):
    x=[-1/math.sqrt(3), 1/math.sqrt(3)]
    w=[1.0,1.0]
    return sum(w[i]*f(x[i]) for i in range(2))
print("gauss2(x^2):", round(gauss2(lambda x: x*x),6))
print("exact x^2:  ", round(2/3,6))
print("gauss2(x^3):", round(gauss2(lambda x: x**3),6))
print("exact x^3:  ", 0)
`,
        needsPlot: false
      },
      {
        id: "w10e2",
        title: "2. Compare: Gauss vs Simpson",
        type: "race",
        desc: "Run to compare Gauss-Legendre n=3 with Simpson.",
        code: `import math
def gauss3(f):
    x=[0, -math.sqrt(3/5), math.sqrt(3/5)]
    w=[8/9, 5/9, 5/9]
    return sum(w[i]*f(x[i]) for i in range(3))
def simp(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n):
        s += (4 if i%2 else 2)*f(a+i*h)
    return s*h/3
f=math.exp
print("gauss3: ", round(gauss3(f),6))
print("simpson:", round(simp(f,-1,1,4),6))
print("exact:  ", round(math.e - 1/math.e,6))
`,
        hints: ["Gauss uses optimal nodes and weights."],
        solution: `import math
def gauss3(f):
    x=[0, -math.sqrt(3/5), math.sqrt(3/5)]
    w=[8/9, 5/9, 5/9]
    return sum(w[i]*f(x[i]) for i in range(3))
def simp(f,a,b,n):
    h=(b-a)/n; s=f(a)+f(b)
    for i in range(1,n):
        s += (4 if i%2 else 2)*f(a+i*h)
    return s*h/3
f=math.exp
print("gauss3: ", round(gauss3(f),6))
print("simpson:", round(simp(f,-1,1,4),6))
print("exact:  ", round(math.e - 1/math.e,6))
`,
        needsPlot: false
      }
    ]
  }
};
