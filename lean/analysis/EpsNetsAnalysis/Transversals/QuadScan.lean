module

public import EpsNetsAnalysis.Transversals.Sampling

@[expose] public section

namespace EpsNets3D.Transversals.Scan
noncomputable section
open scoped Classical
open Finset

variable {I β : Type} [DecidableEq β] [Fintype I] [LinearOrder I] {p : I → Point} {f g : I → β}

/-- 每个标签恰好出现四次。标签相同的点在对应的矩形内，不同标签的矩形不相交。 -/
structure Arrangement (p : I → Point) (f : I → β) : Prop where
  count : ∀ b, (univ.filter (fun i => f i = b)).card = 4
  regions : ∃ B : β → Set Point, (∀ b, AxisRect (B b)) ∧
    (∀ i, p i ∈ B (f i)) ∧ ∀ i j, i ≠ j → Disjoint (B i) (B j)

def Previous (f : I → β) (i j : I) : Prop := j < i ∧ f j = f i ∧
  ∀ k, k < i → f k = f i → k ≤ j

def code (p : I → Point) (f : I → β) (i : I) : Fin 3 :=
  if ∃ j, Previous f i j ∧ (p j).2 ≤ (p i).2 then 1
  else if ∃ j, Previous f i j then 2 else 0

private theorem last_exists {i j : I} (h : j < i) (he : f j = f i) :
    ∃ k, Previous f i k := by
  let U := univ.filter fun y => y < i ∧ f y = f i
  obtain ⟨k,hk,top⟩ := exists_max_image U id ⟨j,mem_filter.mpr ⟨mem_univ _,h,he⟩⟩
  obtain ⟨_,ki,ke⟩ := mem_filter.mp hk
  exact ⟨k,ki,ke,fun y yi ye => top _ (mem_filter.mpr ⟨mem_univ _,yi,ye⟩)⟩

omit [DecidableEq β] in
private theorem digit {i j : I} (h : Previous f i j) :
    code p f i = if (p j).2 ≤ (p i).2 then 1 else 2 := by
  have eq : ∀ k, Previous f i k → k = j :=
    fun k hk => le_antisymm (h.2.2 _ hk.1 hk.2.1) (hk.2.2 _ h.1 h.2.1)
  unfold code
  by_cases ry : (p j).2 ≤ (p i).2
  · rw [ite_eq_left (show ∃ k, Previous f i k ∧ (p k).2 ≤ (p i).2 from ⟨j,h,ry⟩),ite_eq_left ry]
  · have no : ¬ ∃ k, Previous f i k ∧ (p k).2 ≤ (p i).2 := by
      rintro ⟨k,hk,hy⟩
      exact ry (eq k hk ▸ hy)
    rw [ite_eq_right no,ite_eq_left (show ∃ k, Previous f i k from ⟨j,h⟩),ite_eq_right ry]

def Before (i : I) (f g : I → β) : Prop :=
  ∀ j, j < i → ∀ k, k < i → (f j = f k ↔ g j = g k)

/-- 扫描前缀相同，另一种划分尚未完成的组在本划分中也必有后继。 -/
private theorem continues (a : Arrangement p f) (b : Arrangement p g)
    {i k : I} (before : Before i f g) (ki : k < i) (kg : g k = g i) :
    ∃ l, i ≤ l ∧ f l = f k := by
  by_contra! no
  let F := univ.filter fun j => f j = f k
  let G := univ.filter fun j => g j = g k
  have sub : F ⊆ G := by
    intro j hj
    have eq := (mem_filter.mp hj).2
    have ji : j < i := lt_of_not_ge fun le => no j le eq
    exact mem_filter.mpr ⟨mem_univ _,(before j ji k ki).mp eq⟩
  have strict : F ⊂ G := ⟨sub,fun rev => no i le_rfl
    (mem_filter.mp (rev (mem_filter.mpr ⟨mem_univ _,kg.symm⟩))).2⟩
  have lt : F.card < G.card := card_lt_card strict
  exact (ne_of_lt lt) ((a.count _).trans (b.count _).symm)

private theorem blocked (ord : Monotone (fun i => (p i).1)) (a : Arrangement p f)
    (b : Arrangement p g) {i j k : I} (before : Before i f g)
    (hj : Previous f i j) (hk : Previous g i k)
    (mid : ((p j).2 ≤ (p k).2 ∧ (p k).2 ≤ (p i).2) ∨
      ((p i).2 ≤ (p k).2 ∧ (p k).2 ≤ (p j).2)) :
    f k = f i := by
  obtain ⟨l,il,le⟩ := continues a b before hk.1 hk.2.1
  obtain ⟨B,hB,mem,dis⟩ := a.regions
  let z : Point := ((p i).1,(p k).2)
  have m₁ : z ∈ B (f k) := by
    apply hB _ {p k,p l}
    · intro x hx
      simp only [mem_coe,mem_insert,mem_singleton] at hx
      rcases hx with rfl|rfl
      · exact mem k
      · exact le ▸ mem l
    · refine mem_box.mpr ⟨⟨p l, by simp,ord il⟩,⟨p k, by simp,ord hk.1.le⟩,
        ⟨p k,by simp,le_rfl⟩,⟨p k,by simp,le_rfl⟩⟩
  have m₂ : z ∈ B (f i) := by
    apply hB _ {p j,p i}
    · intro x hx
      simp only [mem_coe,mem_insert,mem_singleton] at hx
      rcases hx with rfl|rfl
      · exact hj.2.1 ▸ mem j
      · exact mem i
    · refine mem_box.mpr ⟨⟨p i,by simp,le_rfl⟩,⟨p i,by simp,le_rfl⟩,?_⟩
      rcases mid with ⟨u,v⟩|⟨u,v⟩
      · exact ⟨⟨p i,by simp,v⟩,⟨p j,by simp,u⟩⟩
      · exact ⟨⟨p j,by simp,v⟩,⟨p i,by simp,u⟩⟩
  exact of_not_not fun h => Set.disjoint_left.mp (dis _ _ h) m₁ m₂

private theorem step (ord : Monotone (fun i => (p i).1)) (a : Arrangement p f)
    (b : Arrangement p g) {i j : I} (before : Before i f g)
    (eq : code p f i = code p g i) (ji : j < i) (jf : f j = f i) : g j = g i := by
  obtain ⟨u,hu⟩ := last_exists ji jf
  have has : ∃ v, Previous g i v := by
    by_contra none
    have no : ¬ ∃ v, Previous g i v ∧ (p v).2 ≤ (p i).2 :=
      fun ⟨v,hv,_⟩ => none ⟨v,hv⟩
    rw [digit hu,code,ite_eq_right no,ite_eq_right none] at eq
    split at eq <;> contradiction
  obtain ⟨v,hv⟩ := has
  have back : Before i g f := fun x hx y hy => (before x hx y hy).symm
  have same : g u = g i := by
    rw [digit hu,digit hv] at eq
    by_cases y : ((p u).2 ≤ (p v).2 ∧ (p v).2 ≤ (p i).2) ∨
        ((p i).2 ≤ (p v).2 ∧ (p v).2 ≤ (p u).2)
    · have ve := blocked ord a b before hu hv y
      exact ((before u hu.1 v hv.1).mp (hu.2.1.trans ve.symm)).trans hv.2.1
    · apply blocked ord b a back hv hu
      split at eq <;> split at eq <;> first | contradiction | grind
  exact ((before j ji u hu.1).mp (jf.trans hu.2.1.symm)).trans same

/-- 三个符号确定整个等价关系。相等的纵坐标统一归入从下方延伸。 -/
theorem decode (ord : Monotone (fun i => (p i).1)) (a : Arrangement p f)
    (b : Arrangement p g) (eq : code p f = code p g) :
    ∀ i j, f i = f j ↔ g i = g j := by
  have small : ∀ i j, j < i → (f j = f i ↔ g j = g i) := by
    intro i
    induction i using WellFoundedLT.induction with
    | ind i ih =>
      have before : Before i f g := by
        intro x xi y yi
        rcases lt_trichotomy x y with h|h|h
        · exact ih y yi x h
        · subst x; simp
        · exact eq_comm.trans ((ih x xi y h).trans eq_comm)
      intro j ji
      exact ⟨step ord a b before (congrFun eq i) ji,
        step ord b a (fun x hx y hy => (before x hx y hy).symm) (congrFun eq.symm i) ji⟩
  intro i j
  rcases lt_trichotomy i j with h|h|h
  · exact small j i h
  · subst i; simp
  · exact eq_comm.trans ((small i j h).trans eq_comm)

end
end EpsNets3D.Transversals.Scan
