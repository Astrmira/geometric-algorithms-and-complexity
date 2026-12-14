module

public import EpsNetsAnalysis.Transversals.FullCubic.Ties

@[expose] public section

namespace EpsNets3D.Transversals.FullCubic
noncomputable section
open scoped Classical
open Finset

open TwoB
variable {p q : CubicPoly} {a b c d e : ℝ} {A : Finset CubicPoly} {Z : Finset ℝ}
  {f g : ℝ → CubicPoly} {r : CubicPoly → ℝ} {n : ℕ}


def mirror (p : CubicPoly) : CubicPoly := ⟨-p.c0,-p.c1,-p.c2,-p.c3⟩

@[simp] theorem twice (p : CubicPoly) : mirror (mirror p)=p := by cases p;simp [mirror]

theorem inject : Function.Injective mirror := Function.LeftInverse.injective (g:=mirror) twice

@[simp] theorem mirror_eval (p : CubicPoly) (x : ℝ) : (mirror p).eval x= -p.eval x := by
  simp [mirror,CubicPoly.eval]
  ring

def Bottom (p : CubicPoly) (A : Finset CubicPoly) (x : ℝ) :=
  p ∈ A ∧ ∀ q ∈ A,q ≠ p → p.eval x < q.eval x

theorem rev_bottom (h : Wins p A a) : Bottom (mirror p) (A.image mirror) a := by
  refine ⟨mem_image_of_mem _ h.1,?_⟩
  intro q t e
  obtain ⟨i,m,rfl⟩ := mem_image.mp t
  rw [mirror_eval,mirror_eval,neg_lt_neg_iff]
  exact h.2 i m (fun d => e (congrArg _ d))

theorem rev_top (h : Bottom p A a) : Wins (mirror p) (A.image mirror) a := by
  refine ⟨mem_image_of_mem _ h.1,?_⟩
  intro q t e
  obtain ⟨i,m,rfl⟩ := mem_image.mp t
  rw [mirror_eval,mirror_eval,neg_lt_neg_iff]
  exact h.2 i m (fun d => e (congrArg _ d))

/-- 严格换名由两端有不同严格最低者、内部互不重叠的开区间见证。 -/
def Changes (A : Finset CubicPoly) (W : Finset (ℝ × ℝ)) :=
  (∀ p ∈ W,p.1 < p.2 ∧ ∃ f g,f ≠ g ∧ Bottom f A p.1 ∧ Bottom g A p.2) ∧
  ∀ p ∈ W,∀ q ∈ W,p ≠ q → p.2 ≤ q.1 ∨ q.2 ≤ p.1

def Spectrum (n : ℕ) : Set ℕ :=
  {m | ∃ (A : Finset CubicPoly) (W : Finset (ℝ × ℝ)),
    A.card ≤ n ∧ (∀ p ∈ A,p.c3 ≠ 0) ∧ Changes A W ∧ W.card=m}

theorem upper {m : ℕ} (h : m ∈ Spectrum n) : m ≤ 728*n*invAck n := by
  obtain ⟨A,W,b,_,⟨p,d⟩,rfl⟩ := h
  have t (x : ℝ × ℝ) (a : x ∈ W) :
      ∃ z ∈ Set.Ioo x.1 x.2,TopTie CubicPoly.eval (A.image mirror) z := by
    obtain ⟨e,f,g,l,v,u⟩ := p x a
    exact top_tie e _ (fun i => by unfold CubicPoly.eval;fun_prop)
      (inject.ne l) (rev_top v) (rev_top u)
  obtain ⟨Z,c,q⟩ := disjoint_choices (l:=Prod.fst) (r:=Prod.snd) t d
  rw [← c]
  exact all_ties (card_image_le.trans b) q

theorem lower (p : 10 ≤ invAck n) : ∃ m ∈ Spectrum n,n*invAck n ≤ 256*m+16 := by
  obtain ⟨A,W,b,t,z,o,d⟩ := cubic_switches n p
  refine ⟨W.card,⟨A.image mirror,W,card_image_le.trans b,?_,⟨?_,d⟩,rfl⟩,z⟩
  · intro q e
    obtain ⟨i,m,rfl⟩ := mem_image.mp e
    exact neg_ne_zero.mpr (t _ m).ne
  intro x a
  obtain ⟨e,f,g,l,v,u⟩ := o x a
  exact ⟨e,_,_,inject.ne l,rev_bottom v,rev_bottom u⟩

open Filter in
theorem envelope : ∀ᶠ n : ℕ in Filter.atTop,∃ m,IsGreatest (Spectrum n) m ∧
    n*invAck n ≤ 512*m ∧ m ≤ 728*n*invAck n := by
  filter_upwards [Filter.eventually_gt_atTop (ack 8 3),Filter.eventually_ge_atTop 32] with n h e
  have p : 10 ≤ invAck n := invAck_gt.mpr (by exact_mod_cast h)
  obtain ⟨l,m,z⟩ := lower p
  have g : BddAbove (Spectrum n) := ⟨_,fun _ h => upper h⟩
  have q := Nat.sSup_mem (show (Spectrum n).Nonempty from ⟨l,m⟩) g
  have u := le_csSup g m
  exact ⟨_,⟨q,fun _ a => le_csSup g a⟩,by
    have b := Nat.mul_le_mul e p
    omega,upper q⟩

end
end EpsNets3D.Transversals.FullCubic
