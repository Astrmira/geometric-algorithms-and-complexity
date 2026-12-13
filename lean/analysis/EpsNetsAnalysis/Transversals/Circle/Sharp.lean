module

public import EpsNetsAnalysis.Transversals.Circle.Polygon
public import EpsNetsAnalysis.Transversals.Circle.Angular

@[expose] public section

namespace EpsNets3D.Transversals.Circle
noncomputable section
open scoped Classical
open Finset


open Nav
variable {I : Type} {a b c u v w : ℝ} {p : I → ℝ} {S : Finset I} {i j k : I}

def Round (x : I → Space 2) := Function.Injective x ∧ ∀ i, ‖x i‖ = 1

def polygon (n : ℕ) := unit ∘ regular n

theorem polygon_round (n : ℕ) [NeZero n] : Round (polygon n) :=
  ⟨unit_inj (reg_chart n) (reg_inj n),fun _ => unit_norm _⟩

theorem polygon_table (n : ℕ) [NeZero n] :
    Eucl (polygon n) = ringCover (regular n) := unit_eq (reg_chart n)

theorem upper [Fintype I] [Nonempty I] {x : I → Space 2} (h : Round x) :
    gap (Eucl x) < 4/3 ∧ (opt (Eucl x) = 3 → gap (Eucl x) ≤ 9/7) := by
  obtain ⟨p,b,v⟩ := unit_chart x h.2
  have a : Function.Injective p := fun i j e =>
    h.1 ((v i).symm.trans ((congrArg unit e).trans (v j)))
  have e : Eucl x = ringCover p := by
    rw [←unit_eq b,show unit ∘ p = x from funext v]
  rw [e]
  exact circle_bound b a

theorem heptagon :
    Round (polygon 7) ∧ opt (Eucl (polygon 7)) = 3 ∧ lp (Eucl (polygon 7)) = 7/3 ∧
      gap (Eucl (polygon 7)) = 9/7 := by
  rw [polygon_table]
  have o := polygon_size (n:=7) (m:=1) (t:=2) (by decide) (by decide) (by decide)
    (by decide) (by decide)
  have f := polygon_lp (n:=7) (m:=1) (by decide) (by decide) (by decide)
  refine ⟨polygon_round _,o,by rw [f];norm_num,?_⟩
  rw [gap,o,f]
  norm_num

theorem family (m : ℕ) (a : 0 < m) :
    Round (polygon (6*m+4)) ∧ opt (Eucl (polygon (6*m+4))) = 4 ∧
      lp (Eucl (polygon (6*m+4))) = ((6:ℝ)*m+4)/(2*m+1) ∧
      gap (Eucl (polygon (6*m+4))) = 4/3-4/(3*(6*(m:ℝ)+4)) := by
  have : NeZero (6*m+4) := ⟨by omega⟩
  rw [polygon_table]
  have o := polygon_size (n:=6*m+4) (t:=3) a (by omega) (by omega) (by omega) (by omega)
  have f := polygon_lp (n:=6*m+4) a (by omega) (by omega)
  refine ⟨polygon_round _,o,by rw [f];push_cast;rfl,?_⟩
  rw [gap,o,f]
  push_cast
  field_simp
  ring

def spectrum : Set ℝ :=
  {x | ∃ (n : ℕ) (_ : 0 < n) (u : Fin n → Space 2), Round u ∧ gap (Eucl u) = x}

theorem sharp_circle : IsLUB spectrum (4/3) := by
  constructor
  · rintro _ ⟨n,o,u,h,rfl⟩
    have : NeZero n := ⟨o.ne'⟩
    exact (upper h).1.le
  intro y e
  by_contra! g
  have d : 0 < 4/3-y := by linarith
  obtain ⟨n,t⟩ := exists_nat_gt (4/(4/3-y))
  have a : 0 < n := by exact_mod_cast (show (0:ℝ)<n from (by positivity : 0 < 4/(4/3-y)).trans t)
  obtain ⟨r,_,_,b⟩ := family n a
  have c : gap (Eucl (polygon (6*n+4))) ≤ y := e ⟨_,by omega,_,r,rfl⟩
  rw [b] at c
  have f := (div_lt_iff₀ d).mp t
  have k : 4/(3*(6*(n:ℝ)+4)) < 4/3-y := (div_lt_iff₀ (by positivity)).mpr (by nlinarith)
  linarith

end
end EpsNets3D.Transversals.Circle
