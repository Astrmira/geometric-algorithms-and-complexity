module

public import EpsNetsAnalysis.Transversals.Cluster.Signs
public import EpsNetsAnalysis.Transversals.Cluster.Fractional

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

variable {f : Node m → Space 3}

theorem Strict.table (u : Strict f) : Spec (Eucl f) := by
  refine ⟨fun i j => sub_pos.mp (u.1 i j),?_,fun D i => (sub_neg.mp (u.2.2.1 D i)).not_gt,?_⟩
  · intro i D
    have g := u.2.1 i D
    by_cases h : blocks D i
    · rw [ite_eq_left h] at g
      exact iff_of_false (sub_neg.mp g).not_gt (not_not.mpr h)
    rw [ite_eq_right h] at g
    exact iff_of_true (sub_pos.mp g) h
  intro D F h
  by_contra a
  exact (sub_neg.mp (u.2.2.2 D F a)).not_gt h

theorem test_cont (i j : Node m) :
    ContinuousAt (fun y => diff (y i) (y j)) f :=
  (continuousAt_const.mul ((continuous_apply i).continuousAt.inner
    (continuous_apply j).continuousAt)).sub ((continuous_apply i).continuousAt.norm.pow 2)

theorem Strict.stable (h : Strict f) : ∀ᶠ g in 𝓝 f, Strict g := by
  have p (i j) := test_cont (f:=f) i j
  unfold Strict
  refine Eventually.and ?_ (Eventually.and ?_ (Eventually.and ?_ ?_))
  · exact eventually_all.mpr fun i => eventually_all.mpr fun j =>
      continuousAt_const.eventually_lt (p _ _) (h.1 i j)
  · apply eventually_all.mpr
    intro i
    apply eventually_all.mpr
    intro D
    have t := h.2.1 i D
    by_cases a : blocks D i
    · simp only [a,↓reduceIte] at t ⊢
      exact (p _ _).eventually_lt continuousAt_const t
    simp only [a,↓reduceIte] at t ⊢
    exact continuousAt_const.eventually_lt (p _ _) t
  · exact eventually_all.mpr fun D => eventually_all.mpr fun i =>
      (p _ _).eventually_lt continuousAt_const (h.2.2.1 D i)
  apply eventually_all.mpr
  intro D
  apply eventually_all.mpr
  intro F
  by_cases a : sign D=sign F
  · simp [a]
  exact ((p (.inr D) (.inr F)).eventually_lt continuousAt_const (h.2.2.2 D F a)).mono
    fun _ g _ => g

theorem Strict.valid [NeZero m] (h : Strict f) : Valid f := by
  rintro (i|D) e
  · have t := h.1 i i
    simp [diff,e] at t
  have t := h.2.2.1 D (0,0)
  simp [diff,e] at t

theorem rational (m : ℕ) [NeZero m] :
    ∃ f : Node m → Space 3, Strict f ∧ Valid f ∧ (∀ i,Rational (f i)) ∧
      Function.Injective f ∧ opt (Eucl f) = 3 ∧ lp (Eucl f) = 28*(m:ℝ)/(22*m-1) := by
  obtain ⟨_,h⟩ := strict m
  obtain ⟨f,t,u⟩ := approximate h.stable
  exact ⟨f,u,u.valid,t,u.table.injective,u.table.integral,fractional u.table⟩

end
end EpsNets3D.Transversals.Cluster
