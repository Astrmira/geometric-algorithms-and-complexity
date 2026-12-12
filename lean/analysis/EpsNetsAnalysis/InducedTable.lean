module

public import EpsNetsAnalysis.GridBuffers

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid

def Induced (h d : ℕ) (S : Finset Cell) (E : Finset Label) :=
  ∃ (e : Cell → Cell) (g : Label → Label),
    Set.InjOn e ↑(cells h) ∧ Set.InjOn g ↑(labels h) ∧
    (∀ q ∈ cells h, e q ∈ S) ∧ (∀ x ∈ labels h, g x ∈ labels d ∧ g x ∉ E) ∧
    ∀ q ∈ cells h, ∀ x ∈ labels h, hit d (e q) (g x) ↔ hit h q x

theorem same_hit {d : ℕ} {x : Label} {q : Cell} (h : hit d q x) (v : Cell) :
    hit d v x ↔ same d x.1 v q := by
  unfold hit same
  rw [h.1,h.2]

/-- 所保留的子表逐项同构，包含所有空项。列按原单位格计数。 -/
theorem induced {d h r : ℕ} {E : Finset Label} {S : Finset Cell}
    (sub : E ⊆ labels d) (hs : S ⊆ cells d) (dense : 4^d ≤ 2^r*S.card)
    (depth : 4*(h+1)*(8*gapSize h (loss r (h+1))) ≤ d)
    (del : 12*(h+1)*2^(loss r (h+1))*E.card ≤ (labels d).card) :
    Induced h d S E := by
  obtain ⟨T,f,hT,⟨e,he,eq⟩,good⟩ := retained_pattern sub hs dense depth del
  let g := fun x : Label => row d (f x.1) (e (corner h x))
  have mem (q : Cell) (hq : q ∈ cells h) := hs (hT (he q hq))
  have ok (x : Label) (hx : x ∈ labels h) :
      g x ∈ labels d ∧ g x ∉ E ∧ hit d (e (corner h x)) (g x) := by
    have hi := (mem_labels.mp hx).1
    have hq := corner_mem hx
    have m := mem _ hq
    obtain ⟨mark,clean⟩ := (good _ hi).2 _ (he _ hq)
    have hhit := row_hit mark
    refine ⟨row_label (good _ hi).1 m,?_,hhit⟩
    intro hx'
    exact clean (mem_biUnion.mpr ⟨g x,mem_filter.mpr ⟨hx',rfl⟩,mem_filter.mpr ⟨m,hhit⟩⟩)
  have exactness (q : Cell) (hq : q ∈ cells h) (x : Label) (hx : x ∈ labels h) :
      hit d (e q) (g x) ↔ hit h q x := by
    rw [same_hit (ok x hx).2.2,same_hit (corner_hit h x)]
    exact eq _ (mem_labels.mp hx).1 _ hq _ (corner_mem hx)
  refine ⟨e,g,Pattern.inj eq,?_,fun q hq => hT (he q hq),
    fun x hx => ⟨(ok x hx).1,(ok x hx).2.1⟩,exactness⟩
  intro x hx y hy hxy
  apply separated hx hy
  intro q hq
  rw [← exactness q hq x hx,← exactness q hq y hy,hxy]

def C (h : ℕ) := 32*(h+1)*4^h*(2^(h+1)*5+2)
def K (h : ℕ) := 12*(h+1)*2^(2^(h+1)*5)

/-- 深度只需随密度倒数的对数线性增长。删行比例可达密度的 4^h 次方乘常数。 -/
theorem dyadic_density {d h r : ℕ} {E : Finset Label} {S : Finset Cell}
    (hh : 1 ≤ h) (sub : E ⊆ labels d) (hs : S ⊆ cells d) (dense : 4^d ≤ 2^r*S.card)
    (depth : C h*(r+1) ≤ d) (del : K h*2^(4^h*r)*E.card ≤ (labels d).card) :
    Induced h d S E := by
  apply induced sub hs dense
  · apply le_trans _ depth
    unfold C gapSize
    have e : loss r (h+1)+2 ≤ (2^(h+1)*5+2)*(r+1) := by
      have u : loss r (h+1) ≤ 2^(h+1)*(r+5) := Nat.sub_le _ _
      linarith only [u,Nat.zero_le (2^(h+1)*r),Nat.zero_le r]
    linarith only [Nat.mul_le_mul_left (32*(h+1)*4^h) e]
  · apply le_trans _ del
    unfold K
    rw [Nat.mul_assoc (12*(h+1)) (2^(2^(h+1)*5)) (2^(4^h*r)),← pow_add]
    have le : 2^(h+1) ≤ (4:ℕ)^h := by
      rw [show (4:ℕ) = 2^2 by decide,← pow_mul]
      exact Nat.pow_le_pow_right (by decide) (by omega)
    have e : loss r (h+1) ≤ 2^(h+1)*5 + 4^h*r := by
      apply (Nat.sub_le (2^(h+1)*(r+5)) 5).trans
      linarith only [Nat.mul_le_mul_right r le]
    exact Nat.mul_le_mul_right _ (Nat.mul_le_mul_left _ (Nat.pow_le_pow_right (by decide) e))

end
end EpsNets3D.DenseGrid
