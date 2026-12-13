module

public import EpsNetsAnalysis.Transversals.QuadScan

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

abbrev Slot (s : ℕ) := Fin s × Fin 4

variable {s : ℕ}

def row (x : Slot s → Point) (i : Fin s) : Set Point :=
  box (univ.image fun j => x (i,j))

/-- 每个无序盒族只选一份编号。 -/
def numbering (K : Family) (hc : K.card = s) : Fin s ≃ ↥K :=
  Fintype.equivOfCardEq (by rw [Fintype.card_fin,Fintype.card_coe,hc])

def realizes (K : Family) (x : Slot s → Point) : Prop :=
  ∃ h : K.card = s, ∀ i, row x i = (numbering K h i).val

theorem realizes_iff {K : Family} (h : K.card = s) (x : Slot s → Point) :
    realizes K x ↔ ∀ i, row x i = (numbering K h i).val :=
  ⟨fun ⟨_,e⟩ => e,fun e => ⟨h,e⟩⟩

theorem rows_eq {K : Family} {x : Slot s → Point} (e : realizes K x) :
    univ.image (row x) = K := by
  obtain ⟨h,eq⟩ := e
  ext Q
  constructor
  · intro hq
    obtain ⟨i,_,rfl⟩ := mem_image.mp hq
    rw [eq]
    exact (numbering K h i).property
  · intro hq
    obtain ⟨i,ei⟩ := (numbering K h).surjective ⟨Q,hq⟩
    exact mem_image.mpr ⟨i,mem_univ _,by rw [eq,ei]⟩

def admissible (x : Slot s → Point) : Prop :=
  ∃ K : Family, Packed K ∧ realizes K x

def label (σ : Equiv.Perm (Slot s)) (j : Slot s) := (σ j).1

def shuffle {α : Type} (σ : Equiv.Perm (Slot s)) (x : Slot s → α) := fun j => x (σ.symm j)

private theorem slot_mem (p : Slot s → Point) (σ : Equiv.Perm (Slot s)) (j : Slot s) :
    p j ∈ row (shuffle σ p) (label σ j) := by
  apply subset_box
  exact mem_image.mpr ⟨(σ j).2,mem_univ _,by simp [shuffle,label]⟩

theorem arrange {p : Slot s → Point} {σ : Equiv.Perm (Slot s)}
    (h : admissible (shuffle σ p)) : Scan.Arrangement p (label σ) := by
  obtain ⟨K,hk,hc,eq⟩ := h
  constructor
  · intro i
    have e : univ.filter (fun j => label σ j = i) =
        univ.image (fun d : Fin 4 => σ.symm (i,d)) := by
      ext j
      simp only [mem_filter,mem_univ,true_and,mem_image]
      constructor
      · intro h
        exact ⟨(σ j).2,by rw [← h]; simp [label]⟩
      · rintro ⟨d,rfl⟩
        simp [label]
    rw [e,card_image_of_injective _ (show Function.Injective (fun d : Fin 4 =>
      σ.symm (i,d)) from fun _ _ a => congrArg Prod.snd (σ.symm.injective a))]
    simp
  · refine ⟨row (shuffle σ p),fun _ => box_rect _,slot_mem p σ,?_⟩
    intro i j ne
    rw [eq,eq]
    exact hk _ (numbering K hc i).property _ (numbering K hc j).property
      (fun e => ne ((numbering K hc).injective (Subtype.ext e)))

private theorem same_label {p : Slot s → Point} {σ τ : Equiv.Perm (Slot s)}
    (a : admissible (shuffle σ p)) (b : admissible (shuffle τ p))
    (part : ∀ i j, label σ i = label σ j ↔ label τ i = label τ j) :
    label σ = label τ := by
  have fiber (π : Equiv.Perm (Slot s)) (i) :
      row (shuffle π p) (label π i) =
        box ((univ.filter fun j => label π j = label π i).image p) := by
    unfold row
    congr 1
    ext x
    simp only [mem_image,mem_univ,true_and,mem_filter]
    constructor
    · rintro ⟨d,rfl⟩
      exact ⟨π.symm (label π i,d),by simp [label],rfl⟩
    · rintro ⟨j,hj,rfl⟩
      exact ⟨(π j).2,by rw [← hj];simp [shuffle,label]⟩
  have agree (i) : row (shuffle σ p) (label σ i) = row (shuffle τ p) (label τ i) := by
    rw [fiber,fiber]
    have eq : (univ.filter fun j => label σ j = label σ i) =
        (univ.filter fun j => label τ j = label τ i) := by ext; simp [part]
    rw [eq]
  have all (π : Equiv.Perm (Slot s)) :
      univ.image (fun j => row (shuffle π p) (label π j)) = univ.image (row (shuffle π p)) := by
    ext Q
    simp only [mem_image,mem_univ,true_and]
    constructor
    · rintro ⟨j,hj⟩; exact ⟨_,hj⟩
    · rintro ⟨i,hi⟩; exact ⟨π.symm (i,0),by simpa [label] using hi⟩
  obtain ⟨K,_,eK⟩ := a
  obtain ⟨L,_,eL⟩ := b
  have eq : K = L := by
    have z := congrArg (fun f => univ.image f) (funext agree)
    change univ.image (fun j => row (shuffle σ p) (label σ j)) =
      univ.image (fun j => row (shuffle τ p) (label τ j)) at z
    rwa [all,all,rows_eq eK,rows_eq eL] at z
  subst L
  obtain ⟨hc,rK⟩ := eK
  obtain ⟨_,rL⟩ := eL
  funext j
  apply (numbering K hc).injective
  exact Subtype.ext ((rK _).symm.trans ((agree j).trans (rL _)))

/-- 固定每个位置的组别后，只剩每组内部的四元排列。 -/
private theorem fiber_card (U : Finset (Equiv.Perm (Slot s))) (σ : Equiv.Perm (Slot s))
    (h : ∀ τ ∈ U, label τ = label σ) : U.card ≤ 24^s := by
  let make := fun (f : Fin s → Equiv.Perm (Fin 4)) =>
    fun j : Slot s => ((σ j).1,f (σ j).1 (σ j).2)
  have sub : U.image (fun τ : Equiv.Perm (Slot s) => ⇑τ) ⊆ univ.image make := by
    intro a ha
    obtain ⟨τ,hτ,rfl⟩ := mem_image.mp ha
    let F := fun i d => (τ (σ.symm (i,d))).2
    have fst (i : Fin s) (d : Fin 4) : (τ (σ.symm (i,d))).1 = i := by
      change label τ _ = i
      rw [h _ hτ]
      simp [label]
    have inj (i) : Function.Injective (F i) := by
      intro c d e
      have ee := Prod.ext ((fst i c).trans (fst i d).symm) e
      exact congrArg Prod.snd (σ.symm.injective (τ.injective ee))
    let f : Fin s → Equiv.Perm (Fin 4) := fun i => Equiv.ofBijective (F i)
      (Fintype.bijective_iff_injective_and_card _ |>.mpr ⟨inj i,rfl⟩)
    refine mem_image.mpr ⟨f,mem_univ _,?_⟩
    funext j
    refine Prod.ext (congrFun (h τ hτ).symm j) ?_
    change (τ (σ.symm ((σ j).1,(σ j).2))).2 = (τ j).2
    simp
  have v := (card_le_card sub).trans card_image_le
  rw [card_image_of_injective _ (show Function.Injective (fun τ : Equiv.Perm (Slot s) =>
    ⇑τ) from fun _ _ eq => Equiv.ext (congrFun eq)),card_univ,Fintype.card_fun,
    Fintype.card_perm,Fintype.card_fin,Fintype.card_fin] at v
  exact v

/-- 对每个有编号的点列，计数所有给出不交闭盒且采用固定编号的排列。
同横坐标按原下标打破并列，允许重复数据。 -/
theorem scan_count (p : Slot s → Point) :
    (univ.filter fun σ : Equiv.Perm (Slot s) => admissible (shuffle σ p)).card ≤
      3^(4*s)*24^s := by
  let idx := Fintype.equivFin (Slot s)
  let key := fun i : Slot s => toLex ((p i).1,idx i)
  let ordI : LinearOrder (Slot s) := LinearOrder.lift' key (fun i j e =>
    idx.injective (congrArg Prod.snd (toLex.injective e)))
  have ord : @Monotone (Slot s) ℝ ordI.toPartialOrder.toPreorder inferInstance (fun i => (p i).1) :=
    fun i j e => Prod.Lex.monotone_fst (key i) (key j) e
  let good := univ.filter fun σ : Equiv.Perm (Slot s) => admissible (shuffle σ p)
  let enc := fun σ : Equiv.Perm (Slot s) => Scan.code p (label σ)
  have bound (z) (hz : z ∈ good.image enc) : (good.filter (fun τ => enc τ = z)).card ≤ 24^s := by
    obtain ⟨σ,hσ,rfl⟩ := mem_image.mp hz
    apply fiber_card _ σ
    intro τ ht
    obtain ⟨hτ,eq⟩ := mem_filter.mp ht
    have a := (mem_filter.mp hτ).2
    have b := (mem_filter.mp hσ).2
    exact same_label a b (Scan.decode ord (arrange a) (arrange b) eq)
  have size : (good.image enc).card ≤ 3^(4*s) := by
    apply le_trans (card_le_univ _)
    simp [Slot,mul_comm]
  exact (card_le_mul_card_image good (24^s) bound).trans
    ((Nat.mul_le_mul_left _ size).trans_eq (mul_comm _ _))

end
end EpsNets3D.Transversals
