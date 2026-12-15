module

public import EpsNetsAnalysis.Transversals.Proof19.Averaging

@[expose] public section
namespace EpsNets3D.Transversals.Hard.Code
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

variable {I J F : Type} [Fintype I] [Field F] [Fintype F]
  {S T : Finset I} {i j : I} {a b c : I → F} {d t τ : ℕ}
  {f g : Act I} {D : (I → F) → ℝ}

omit [Fintype I] [Fintype F] in
theorem box_sum (p : InBox S a) (q : InBox T b) : InBox (S ∪ T) (a+b) := by
  intro i h
  simp only [mem_union,not_or] at h
  simp [p i h.1,q i h.2]

omit [Fintype I] [Fintype F] in
theorem box_cut (p : InBox (S ∪ T) a) : InBox T (a-mask S a) := by
  intro i h
  by_cases l : i ∈ S
  · simp [mask,l]
  simp [p i (by simp [h,l]),mask,l]

theorem slide (p : InBox (S ∪ T) c) (D : (I → F) → ℝ) :
    block S (fun a => block T (fun b => D (a+b+c))) =
      block S (fun a => block T (fun b => D (a+b))) := by
  calc
    _ = block S (fun a => block T (fun b => D ((a+mask S c)+(b+(c-mask S c))))) := by
      unfold block
      apply avg_congr;intro a;apply avg_congr;intro b
      apply congrArg D;abel
    _ = block S (fun a => block T (fun b => D ((a+mask S c)+b))) := by
      apply avg_congr;intro a
      exact translation (box_cut p) (fun b => D ((mask S a+mask S c)+b))
    _ = _ := translation (in_mask _ c) (fun a => block T (fun b => D (a+b)))

theorem block_swap (f : (I → F) → (I → F) → ℝ) :
    block S (fun a => block T (f a)) = block T (fun b => block S (fun a => f a b)) :=
  switch fun a b => f (mask S a) (mask T b)

/-- 在两个坐标子群上相继平均，等于在并集的坐标子群上平均。 -/
theorem join (S T : Finset I) (D : (I → F) → ℝ) :
    block S (fun a => block T (fun b => D (a+b))) = block (S ∪ T) D := by
  calc
    _ = block (S ∪ T) (fun c => block S fun a => block T fun b => D (a+b+c)) := by
      have g (c : I → F) := slide (S:=S) (T:=T) (in_mask _ c) D
      unfold block at *
      simp only [g,avg_const]
    _ = block S (fun a => block T fun b => block (S ∪ T) fun c => D (c+(a+b))) := by
      rw [block_swap]
      apply avg_congr;intro x
      dsimp only
      rw [block_swap]
      unfold block
      apply avg_congr;intro y;apply avg_congr;intro z
      apply congrArg D;abel
    _ = _ := by
      have q (a b : I → F) := translation (box_sum (in_mask S a) (in_mask T b)) D
      unfold block at *
      simp only [q,avg_const]

end
end EpsNets3D.Transversals.Hard.Code
