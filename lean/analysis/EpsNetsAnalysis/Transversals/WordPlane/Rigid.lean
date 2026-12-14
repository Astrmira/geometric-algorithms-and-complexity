module

public import EpsNetsAnalysis.Transversals.WordPlane.Generic

@[expose] public section

namespace EpsNets3D.Transversals.WordPlane
noncomputable section
open scoped Classical
open Finset

open Real Polynomial DHJ
variable {A I J K : Type} {x y z : ℝ}


def Apart (a b c : A) := a ≠ b ∧ a ≠ c ∧ b ≠ c

theorem Apart.rev {a b c : A} (p : Apart a b c) : Apart a c b :=
  ⟨p.2.1,p.1,p.2.2.symm⟩

def chord (a b c p q r : A) (u : A → ℝ) :=
  (u a-u b)*(u p-u r)-(u a-u c)*(u p-u q)

theorem smooth_chord (a b c p q r : A) : Smooth (chord a b c p q r) :=
  (((Smooth.coord a).sub (.coord b)).mul ((Smooth.coord p).sub (.coord r))).sub
    (((Smooth.coord a).sub (.coord c)).mul ((Smooth.coord p).sub (.coord q)))

variable {a b c p q r : A}

theorem match_left (s : Apart a b c) (t : p ≠ q)
    (h : ∀ u,chord a b c p q r u=0) : p=a ∨ p=b := by
  by_contra! e
  let v (i : A) : ℝ := if i=p then 2 else if i=a ∨ i=b then 0 else 1
  have z := h v
  obtain ⟨l,m,n⟩ := s
  have u : v a=0 := by simp [v,e.1.symm]
  have j : v b=0 := by simp [v,e.2.symm]
  have w : v c ≠ 0 := by
    by_cases y : c=p <;> simp [v,y,m.symm,n.symm]
  have k : v p ≠ v q := by simp [v,t.symm];split <;> norm_num
  unfold chord at z
  rw [u,j,sub_self,zero_mul,zero_sub,zero_sub] at z
  exact (mul_ne_zero (neg_ne_zero.mpr w) (sub_ne_zero.mpr k)) (neg_eq_zero.mp z)

theorem match_order (s : Apart a b c) (t : Apart p q r)
    (h : ∀ u,chord a b c p q r u=0) : a=p ∧ b=q ∧ c=r := by
  have f : ∀ u,chord a c b p r q u=0 := by
    intro u;unfold chord;have := h u;unfold chord at this;linarith
  have g : ∀ u,chord b a c q p r u=0 := by
    intro u;unfold chord;have := h u;unfold chord at this;linarith
  have k : ∀ u,chord c a b r p q u=0 := by
    intro u;unfold chord;have := h u;unfold chord at this;linarith
  have v := match_left s t.1 h
  have w := match_left s.rev t.2.1 f
  have d : a=p := by
    rcases v with l|l
    · exact l.symm
    exact (w.resolve_right (fun z => s.2.2 (l.symm.trans z))).symm
  subst p
  exact ⟨rfl,((match_left ⟨s.1.symm,s.2.2,s.2.1⟩ t.1.symm g).resolve_right t.1.symm).symm,
    ((match_left ⟨s.2.1.symm,s.2.2.symm,s.1⟩ t.2.1.symm k).resolve_right t.2.1.symm).symm⟩

structure Rigid (u : A → ℝ) : Prop where
  inj : Function.Injective u
  ratios : ∀ a b c p q r,Apart a b c → Apart p q r → chord a b c p q r u=0 →
    a=p ∧ b=q ∧ c=r

end
end EpsNets3D.Transversals.WordPlane
