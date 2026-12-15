module

public import EpsNetsAnalysis.Transversals.Proof17.Euler

@[expose] public section
namespace EpsNets3D.Transversals.Records.Stair
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

variable {A B K : Type} {d k : ℕ} [DecidableEq A]

/-- 双向壳分解所需的有限数据。每块有 d 个标号，每个余维一的子集有唯一的另一块。
    lower 和 upper 分别记通向低位和高位邻块时要去掉的标号。 -/
structure Gallery (A B : Type) [DecidableEq A] (d : ℕ) where
  tile : B → Finset A
  lower : B → Finset A
  height : B → ℕ
  size : ∀ i, (tile i).card = d
  sub : ∀ i, lower i ⊆ tile i
  up : ∀ {i j}, lower i ⊆ tile j → i = j ∨ height i < height j
  down : ∀ {i j}, tile i \ lower i ⊆ tile j → i = j ∨ height j < height i
  next : ∀ i, ∀ a ∈ tile i, ∃! j, j ≠ i ∧ (tile i).erase a ⊆ tile j

variable (G : Gallery A B d) {i j : B} {a : A}

def Gallery.upper (i : B) := G.tile i \ G.lower i

abbrev Gallery.row (k : ℕ) := {i : B // (G.lower i).card = k}

theorem Gallery.upper_size (i) : (G.upper i).card + (G.lower i).card = d := by
  have l := card_le_card (G.sub i)
  unfold Gallery.upper
  rw [card_sdiff_of_subset (G.sub i),Nat.sub_add_cancel l,G.size]

theorem Gallery.unique (h : G.tile i ⊆ G.tile j) : i = j := by
  have e := eq_of_subset_of_card_le h (by rw [G.size,G.size])
  exact (G.up ((G.sub _).trans h)).resolve_right fun r =>
    (G.up ((G.sub _).trans e.ge)).elim (fun t => r.ne (congrArg G.height t.symm))
      (not_lt_of_ge r.le)

theorem Gallery.rises (_t : a ∈ G.tile i) (l : j ≠ i) (q : (G.tile i).erase a ⊆ G.tile j) :
    (a ∈ G.lower i → G.height j < G.height i) ∧
    (a ∉ G.lower i → G.height i < G.height j) := by
  constructor
  · intro m
    refine (G.down ?_).resolve_left l.symm
    exact fun _ b => q (mem_erase.mpr ⟨fun e => (mem_sdiff.mp b).2 (e ▸ m),(mem_sdiff.mp b).1⟩)
  intro m
  refine (G.up ?_).resolve_left l.symm
  exact fun _ b => q (mem_erase.mpr ⟨fun e => m (e ▸ b),G.sub i b⟩)

variable [Fintype B]

def Gallery.flip : Gallery A B d where
  tile := G.tile
  lower := G.upper
  height := fun i => univ.sup G.height - G.height i
  size := G.size
  sub _ := sdiff_subset
  up := by
    intro i j h
    refine (G.down h).imp id (fun l => ?_)
    have := le_sup (f:=G.height) (mem_univ i)
    omega
  down := by
    intro i j h
    have e : G.tile i \ G.upper i = G.lower i := by
      ext x
      by_cases q : x ∈ G.lower i
      · simp [Gallery.upper,q,G.sub i q]
      simp [Gallery.upper,q]
    rw [e] at h
    refine (G.up h).imp id (fun l => ?_)
    have := le_sup (f:=G.height) (mem_univ j)
    omega
  next := G.next

theorem Gallery.first {S : Finset A} (h : ∃ i, S ⊆ G.tile i) :
    ∃ i, G.lower i ⊆ S ∧ S ⊆ G.tile i := by
  obtain ⟨p,l⟩ := h
  obtain ⟨i,t,f⟩ := exists_min_image (univ.filter fun i => S ⊆ G.tile i)
    G.height ⟨p,mem_filter.mpr ⟨mem_univ _,l⟩⟩
  have n := (mem_filter.mp t).2
  refine ⟨i,fun a m => ?_,n⟩
  by_contra r
  obtain ⟨j,⟨d,e⟩,_⟩ := G.next i a (G.sub i m)
  have k : S ⊆ G.tile j := fun b l => e (mem_erase.mpr ⟨fun w => r (w ▸ l),n l⟩)
  exact (G.rises (G.sub i m) d e |>.1 m).not_ge (f j (mem_filter.mpr ⟨mem_univ _,k⟩))

end
end EpsNets3D.Transversals.Records.Stair
