module

public import EpsNetsAnalysis.Transversals.Cluster.Stable
public import EpsNetsAnalysis.Transversals.Hyperbolic.Scale

@[expose] public section

namespace EpsNets3D.Transversals.Cluster
noncomputable section
open scoped Classical
open Finset


open Nav
variable {i j : Label} {r t : Row} {m : ℕ} {a b c : Fin m} {e : Arc} {x y z : ℝ}

variable {p q : Particle m} {D F : Disk m} {R : Node m → Node m → Prop}

open Filter Topology
variable {w v : Site} {G H : Circle} {s t' δ : ℝ}

variable {P : Particle m → Site} {V : Disk m → Circle}

structure Layout (P : Particle m → Site) (V : Disk m → Circle) : Prop where
  pos : ∀ D,0 < (V D).A
  signs : ∀ D,if sign D then 0 < (V D).B else (V D).B < 0
  cover : ∀ D p,if blocks D p then power (V D) (P p) < 0 else 0 < power (V D) (P p)

theorem layout (m : ℕ) : ∃ P V, Layout (m:=m) P V := by
  have a := eventually_all.mpr (fun D : Disk m => eventually_all.mpr fun p => stable D p)
  have b := eventually_all.mpr (fun D : Disk m => stable_side D)
  obtain ⟨t,g,r,l⟩ := Hyp.positive_rational (b.and a)
  refine ⟨point t,test t,?_,r,fun D p => l D p g⟩
  rintro (⟨e,i⟩|u)
  · exact positive (key e)
  exact positive ordinary

def vec (x y z : ℝ) : Space 3 := WithLp.toLp 2 ![x,y,z]
def raw (s : ℝ) (G : Circle) := vec (s*G.A) G.B (s*G.C)
def primal (s δ : ℝ) (w : Site) := vec (1+δ*(w.x^2+w.y^2)) (δ*s*w.x) (δ*w.y)
def image (s δ : ℝ) (G : Circle) := (2*s*(G.A-δ*G.E))⁻¹ • raw s G
def base := vec 1 0 0

theorem pairing (x y z a b c : ℝ) :
    inner ℝ (vec x y z) (vec a b c) = x*a+y*b+z*c := by
  rw [inner_sum]
  simp [vec,Fin.sum_univ_succ]
  ring

theorem base_norm : ‖base‖^2=1 := by
  rw [←real_inner_self_eq_norm_sq,base,pairing]
  norm_num

theorem primal_zero (s : ℝ) (w : Site) : primal s 0 w = base := by simp [primal,base]

theorem primal_ne (s : ℝ) (l : 0 ≤ δ) (w : Site) : primal s δ w ≠ 0 := by
  intro h
  have t := congrArg (fun v : Space 3 => v 0) h
  simp [primal,vec] at t
  exact (show 0 < 1+δ*(w.x^2+w.y^2) by positivity).ne' t

theorem raw_eq (s : ℝ) (G H : Circle) :
    inner ℝ (raw s G) (raw s H) = s*G.A*(s*H.A)+G.B*H.B+s*G.C*(s*H.C) :=
  pairing ..

structure Narrow (s : ℝ) (V : Disk m → Circle) : Prop where
  pos : 0 < s
  large : ∀ D,(2*s*(V D).A)^2 < ‖raw s (V D)‖^2
  opp : ∀ D F,sign D ≠ sign F → inner ℝ (raw s (V D)) (raw s (V F)) < 0

theorem Layout.narrow (h : Layout P V) : ∃ s, Narrow s V := by
  have a : ∀ᶠ s : ℝ in 𝓝 0,∀ D,(2*s*(V D).A)^2 < ‖raw s (V D)‖^2 := by
    apply eventually_all.mpr
    intro D
    simp_rw [←real_inner_self_eq_norm_sq,raw_eq]
    have v : (V D).B ≠ 0 := by
      have q := h.signs D
      split at q;exact q.ne';exact q.ne
    apply ContinuousAt.eventually_lt (by fun_prop) (by fun_prop)
    simpa using mul_self_pos.mpr v
  have b : ∀ᶠ s : ℝ in 𝓝 0,∀ D F,sign D ≠ sign F → inner ℝ (raw s (V D)) (raw s (V F)) < 0 := by
    apply eventually_all.mpr
    intro D
    apply eventually_all.mpr
    intro F
    by_cases l : sign D=sign F
    · simp [l]
    have u : (V D).B*(V F).B < 0 := by
      have d := h.signs D
      have f := h.signs F
      cases x : sign D <;> cases y : sign F <;> simp [x,y] at l d f
      · exact mul_neg_of_neg_of_pos d f
      exact mul_neg_of_pos_of_neg d f
    simp only [ne_eq,l,not_false_eq_true,forall_const,raw_eq]
    apply ContinuousAt.eventually_lt (by fun_prop) continuousAt_const
    simpa using u
  obtain ⟨q,t,e,g⟩ := Hyp.positive_rational (a.and b)
  exact ⟨q,t,e,g⟩

end
end EpsNets3D.Transversals.Cluster
