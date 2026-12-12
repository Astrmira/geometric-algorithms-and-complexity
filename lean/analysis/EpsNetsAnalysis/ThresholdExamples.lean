module

public import EpsNetsAnalysis.SupplementData

@[expose] public section

namespace EpsNets3D.Supplement
noncomputable section
open scoped Classical
open Finset


abbrev Space := ℝ × ℝ × ℝ
abbrev Ball := ContinuousBall3 ℝ

def point (p : List IntPt3) (i : ℕ) : Space :=
  let z := getPt3D p i
  (zCast z.1,zCast z.2.1,zCast z.2.2)

def input (p : List IntPt3) := (range p.length).image (point p)

variable {p : List IntPt3} {n t : ℕ} {rows : List Record}

theorem distinct (h : ((List.range p.length).map (getPt3D p)).Nodup) :
    Set.InjOn (point p) ↑(range p.length) := by
  intro i hi j hj he
  apply List.inj_on_of_nodup_map h (List.mem_range.mpr (mem_range.mp hi))
    (List.mem_range.mpr (mem_range.mp hj))
  change (((getPt3D p i).1:ℝ),((getPt3D p i).2.1:ℝ),((getPt3D p i).2.2:ℝ)) =
    (((getPt3D p j).1:ℝ),((getPt3D p j).2.1:ℝ),((getPt3D p j).2.2:ℝ)) at he
  simp only [Prod.mk.injEq,Int.cast_inj] at he
  exact Prod.ext he.1 (Prod.ext he.2.1 he.2.2)

theorem as_filter (n : ℕ) (f : ℕ → Bool) :
    countIn f (List.range n) = ((range n).filter (fun i => f i)).card := by
  have h (l : List ℕ) : countIn f l = (l.filter f).length := by
    induction l with
    | nil => rfl
    | cons a l ih =>
      simp only [countIn,List.filter_cons,ih]
      split <;> simp [Nat.add_comm]
  rw [h,← List.toFinset_card_of_nodup (List.nodup_range.filter _),List.toFinset_filter,
    List.toFinset_range]

theorem verified.trace (h : verified p n t rows) (r : Record) (hr : r ∈ rows) :
    ∃ B : Ball, r.1.length = 3 ∧ ((input p).filter B.contains).card = 3 ∧
      ∀ i, B.contains (point p i) ∧ i < p.length ↔ i ∈ r.1 := by
  have ok := List.all_eq_true.mp h.2.2.2.2.1 r hr
  simp only [wellFormed,Bool.and_eq_true,decide_eq_true_eq,beq_iff_eq] at ok
  obtain ⟨⟨hd,hm,l⟩,e⟩ := ok
  let B : Ball := scaledToContinuousBall r.2 hd hm
  have hit (i : ℕ) : B.contains (point p i) ↔ scaledBallContainsPt r.2 (getPt3D p i) = true :=
    scaledToContinuousBall_iff _ _ _ _
  have eq : (range p.length).filter (fun i => B.contains (point p i)) = (fullTrace p r.2).toFinset := by
    ext i
    simp [fullTrace,hit]
  refine ⟨B,l,?_,?_⟩
  · unfold input
    rw [filter_image,card_image_of_injOn ((distinct h.2.1).mono (filter_subset _ _)),eq,
      List.toFinset_card_of_nodup (show (fullTrace p r.2).Nodup from List.nodup_range.filter _),e,l]
  intro i
  rw [← e]
  simp [fullTrace,hit,and_comm]

/-- 全部五元子集含一枚已实现的三元组，所以每张强网至多漏掉四点。 -/
theorem verified.lower (h : verified p n t rows) (hn : 0 < n) :
    (input p).card = n ∧ ∀ N, StrongNetAtLeast ContinuousBall3.contains (3/(n:ℝ)) (input p) N →
      n-4 ≤ N.card := by
  have sz : (input p).card = n := by
    unfold input; rw [card_image_of_injOn (distinct h.2.1),card_range,h.1]
  refine ⟨sz,?_⟩
  intro N net
  let miss := fun i => decide (point p i ∉ N)
  have le : countIn miss (List.range n) < 5 := by
    by_contra! many
    obtain ⟨s,hs,bad⟩ := exists_mem_enumSubsets _ _ _ many
    obtain ⟨r,hr,sub⟩ := List.any_eq_true.mp (List.all_eq_true.mp h.2.2.2.2.2 s hs)
    obtain ⟨B,_,ht,e⟩ := h.trace r hr
    have hB : 3/(n:ℝ)*(input p).card ≤ ((input p).filter B.contains).card := by
      rw [ht,sz,div_mul_cancel₀ _ (by positivity)]; norm_num
    obtain ⟨x,hx,u⟩ := net.2 B hB
    obtain ⟨i,hi,rfl⟩ := mem_image.mp (net.1 hx)
    have hi' := List.contains_iff_mem.mp
      (List.all_eq_true.mp sub i ((e i).mp ⟨u,mem_range.mp hi⟩))
    exact (of_decide_eq_true (bad i hi')) hx
  rw [as_filter,← h.1] at le
  let M := (range p.length).filter (fun i => miss i = true)
  have u : input p \ N ⊆ M.image (point p) := by
    intro x hx
    obtain ⟨h1,h2⟩ := mem_sdiff.mp hx
    obtain ⟨i,hi,rfl⟩ := mem_image.mp h1
    exact mem_image_of_mem _ (mem_filter.mpr ⟨hi,decide_eq_true h2⟩)
  have e : (input p \ N).card < 5 := lt_of_le_of_lt ((card_le_card u).trans card_image_le) le
  rw [card_sdiff_of_subset net.1,sz] at e
  omega

theorem eleven_twelve :
    ((input pts11).card = 11 ∧ ∀ N,
      StrongNetAtLeast ContinuousBall3.contains (3/(11:ℝ)) (input pts11) N → 7 ≤ N.card) ∧
    ((input pts12).card = 12 ∧ ∀ N,
      StrongNetAtLeast ContinuousBall3.contains (3/(12:ℝ)) (input pts12) N → 8 ≤ N.card) := by
  constructor
  · simpa using check11.lower (by decide)
  simpa using check12.lower (by decide)


/-- 不同下标表在实点上确实给出不同的完整球迹。 -/
theorem verified.inventory (h : verified p n t rows) :
    ∃ U : Finset (Finset Space), U.card = t ∧
      ∀ A ∈ U, A.card = 3 ∧ ∃ B : Ball, A = (input p).filter B.contains := by
  let L := (rows.map Prod.fst).toFinset
  let F := fun l : List ℕ => l.toFinset.image (point p)
  have full (l : List ℕ) (hl : l ∈ L) :
      ∃ r ∈ rows, l = fullTrace p r.2 ∧ l = r.1 := by
    obtain ⟨r,hr,rfl⟩ := List.mem_map.mp (List.mem_toFinset.mp hl)
    have ok := List.all_eq_true.mp h.2.2.2.2.1 r hr
    simp only [wellFormed,Bool.and_eq_true,beq_iff_eq] at ok
    exact ⟨r,hr,ok.2.symm,rfl⟩
  have inj : Set.InjOn F ↑L := by
    intro l hl m hm e
    obtain ⟨a,_,ha,_⟩ := full l hl
    obtain ⟨b,_,hb,_⟩ := full m hm
    have aux (l : List ℕ) (r : Record) (u : l = fullTrace p r.2)
        (i : ℕ) (hi : i ∈ List.range p.length) :
        point p i ∈ F l ↔ scaledBallContainsPt r.2 (getPt3D p i) = true := by
      rw [u]
      constructor
      · intro h'
        obtain ⟨j,hj,eq⟩ := mem_image.mp h'
        obtain ⟨hj,g⟩ := List.mem_filter.mp (List.mem_toFinset.mp hj)
        rwa [distinct h.2.1 (mem_range.mpr (List.mem_range.mp hj))
          (mem_range.mpr (List.mem_range.mp hi)) eq] at g
      exact fun g => mem_image_of_mem _ (List.mem_toFinset.mpr (List.mem_filter.mpr ⟨hi,g⟩))
    refine ha.trans (Eq.trans ?_ hb.symm)
    apply List.filter_congr
    intro i hi
    apply Bool.eq_iff_iff.mpr
    rw [← aux _ a ha _ hi,← aux _ b hb _ hi,e]
  refine ⟨L.image F,?_,?_⟩
  · rw [card_image_of_injOn inj]
    unfold L
    rw [List.toFinset_card_of_nodup h.2.2.2.1,List.length_map,h.2.2.1]
  intro A hA
  obtain ⟨l,hl,rfl⟩ := mem_image.mp hA
  obtain ⟨r,hr,_,rfl⟩ := full l hl
  obtain ⟨B,_,sz,e⟩ := h.trace r hr
  have a : F r.1 = (input p).filter B.contains := by
    ext x
    constructor
    · intro hx
      obtain ⟨i,hi,rfl⟩ := mem_image.mp hx
      obtain ⟨hit',mem⟩ := (e i).mpr (List.mem_toFinset.mp hi)
      exact mem_filter.mpr ⟨mem_image_of_mem _ (mem_range.mpr mem),hit'⟩
    intro hx
    obtain ⟨m,k⟩ := mem_filter.mp hx
    obtain ⟨i,hi,rfl⟩ := mem_image.mp m
    exact mem_image_of_mem _ (List.mem_toFinset.mpr ((e i).mp ⟨k,mem_range.mp hi⟩))
  exact ⟨by rwa [a],B,a⟩

end
end EpsNets3D.Supplement
