module

public import EpsNetsAnalysis.Transversals.Cluster.Pairs

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

/-- 清除分母后记圆幂为 A(x²+y²)+Bx+Cy+E。 -/
structure Site where
  x : ℝ
  y : ℝ

structure Circle where
  A : ℝ
  B : ℝ
  C : ℝ
  E : ℝ

def power (d : Circle) (p : Site) := d.A*(p.x^2+p.y^2)+d.B*p.x+d.C*p.y+d.E
def seed (i : Label) : Site := ⟨(site i).x,(site i).y⟩
def tangentDir (i : Label) : Site := ⟨(site i).u,(site i).v⟩
def form (r : Row) : Circle := ⟨(data r).a,(data r).b,(data r).c,(data r).e⟩

def point (t : ℝ) (p : Particle m) : Site :=
  ⟨(seed p.1).x+t*p.2.val*(tangentDir p.1).x,
    (seed p.1).y+t*p.2.val*(tangentDir p.1).y⟩

def move (d : Circle) (v : Site) (b t : ℝ) : Circle :=
  ⟨d.A,d.B-2*d.A*(t*b)*v.x,d.C-2*d.A*(t*b)*v.y,
   d.E-t*b*(d.B*v.x+d.C*v.y)+d.A*((t*b)^2-t^2/2)*(v.x^2+v.y^2)⟩

def test (t : ℝ) : Disk m → Circle
  | .inl (e,b) => move (form (key e)) (tangentDir (data (key e)).pivot) b.val t
  | .inr _ => form ordinary

theorem power_cast (r : Row) (i : Label) : power (form r) (seed i) = (score r i:ℝ) := by
  simp [power,form,seed,score]

theorem positive (r : Row) : 0 < (form r).A := by
  change (0:ℝ) < (data r).a
  exact_mod_cast (circles r).1

theorem nonzero (r : Row) : (form r).B ≠ 0 := by
  change ((data r).b:ℝ) ≠ 0
  exact_mod_cast (circles r).2

theorem strict_out (u : ¬contact r i) :
    (full r i → power (form r) (seed i) < 0) ∧
    (¬full r i → 0 < power (form r) (seed i)) := by
  have t := chart r i
  rw [ite_eq_right u] at t
  rw [power_cast]
  refine ⟨fun h => ?_,fun h => ?_⟩
  · rw [ite_eq_left h] at t;exact_mod_cast t
  rw [ite_eq_right h] at t;exact_mod_cast t

theorem per_copy (g : contact (key e) i) (t : ℝ) (a b : Fin m) :
    power (test t (.inl (e,b))) (point t (i,a)) =
      (form (key e)).A*t^2*(((a.val:ℝ)-b.val)^2-1/2)*
        ((tangentDir i).x^2+(tangentDir i).y^2) := by
  have p := chart (key e) i
  rw [ite_eq_left g] at p
  let D := form (key e)
  let v := tangentDir i
  let w := seed i
  have l : power D w = 0 := by rw [power_cast,p.2.1,Int.cast_zero]
  have k : (2*D.A*w.x+D.B)*v.x+(2*D.A*w.y+D.C)*v.y = 0 := by
    unfold D w v form seed tangentDir
    have h := congrArg (fun n : ℤ => (n:ℝ)) p.2.2
    simp [tangent] at h
    exact h
  rw [test,g.2]
  change power (move D v b.val t) ⟨w.x+t*a.val*v.x,w.y+t*a.val*v.y⟩ =
    D.A*t^2*(((a.val:ℝ)-b.val)^2-1/2)*(v.x^2+v.y^2)
  unfold power move
  dsimp only
  unfold power at l
  linarith only [l,congrArg ((t*((a.val:ℝ)-b.val))*·) k]

end
end EpsNets3D.Transversals.Cluster
