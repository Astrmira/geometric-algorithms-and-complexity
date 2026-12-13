/-
  Doubling for one pair doubles its exclusion factor, without
  reducing the other exclusion factors. We keep a finite type of
  leaves, without specifying an ordering on their addresses.
-/
module
public import EpsNetsAnalysis.BranchDuplicate
public import EpsNetsAnalysis.BranchAlphabet

@[expose] public section
namespace EpsNets3D.Branch
noncomputable section
open Filter Topology Matrix
open scoped Classical

variable {ι κ α β : Type}

lemma edge_map {P : ι → Site} {f : κ → ι} (hf : Function.Injective f)
    {i j : κ} {t : ℝ} (he : Edge P (f i) (f j) t) : Edge (P ∘ f) i j t := by
  obtain ⟨hx,c,h₂,h₃,ha,hb,hs⟩ := he
  exact ⟨hx,c,h₂,h₃,ha,hb,fun z hi hj => hs (f z) (hf.ne hi) (hf.ne hj)⟩

lemma facet_map {P : ι → Site} {f : κ → ι} (hf : Function.Injective f)
    {q : Quad κ} {T : Finset ℝ} (he : Facet P T (f ∘ q)) : Facet (P ∘ f) T q := by
  obtain ⟨hr,c,hc,he,hs⟩ := he
  refine ⟨hr,c,hc,he,?_⟩
  intro z hn
  apply hs
  rintro ⟨j,hj⟩
  exact hn ⟨j,hf hj⟩

def Free (P : β × α → Site) (T : Finset ℝ) (S : β → Finset α) : Prop :=
  ∀ q : Quad (β × α), Facet P T q → ¬∀ j, (q j).2 ∈ S (q j).1

def copies [Fintype β] (S : β → Finset α) (e : α × α) :=
  ∑ i, if e ∈ (S i).offDiag then 1 else (0 : ℕ)

def Achievable (v : α × α → ℕ) : Prop :=
  ∃ (β : Type) (_ : Fintype β) (P : β × α → Site)
      (T : Finset ℝ) (times : α × α → ℝ),
    0 < Fintype.card β ∧ Function.Injective (fun i => (P i).x) ∧
    (∀ e, e.1 ≠ e.2 → times e ∈ T ∧
      ∀ i : β, Edge P (i,e.1) (i,e.2) (times e)) ∧
    ∀ S : β → Finset α, Free P T S → ∀ e, v e * copies S e ≤ Fintype.card β

variable [Fintype α]

lemma first {P : α → Site} (h : Alphabet P) :
    Achievable (fun _ : α × α => 1) := by
  have aux (e : α × α) : ∃ t, e.1 ≠ e.2 → Edge P e.1 e.2 t := by
    by_cases h₀ : e.1 = e.2
    · exact ⟨0,fun he => False.elim (he h₀)⟩
    obtain ⟨t,_,ht⟩ := h.2 e.1 e.2 h₀
    exact ⟨t,fun _ => ht⟩
  choose times ht using aux
  refine ⟨Unit,inferInstance,P ∘ Prod.snd,Finset.univ.image times,times,
    by simp,?_,?_,?_⟩
  · exact h.1.comp (fun _ _ he => Prod.ext (Subsingleton.elim _ _) he)
  · intro e he
    refine ⟨Finset.mem_image.mpr ⟨e,Finset.mem_univ _,rfl⟩,?_⟩
    intro i
    exact edge_map (fun _ _ hf => Prod.ext (Subsingleton.elim _ _) hf) (ht e he)
  · intro S _ e
    unfold copies
    rw [one_mul,Finset.sum_boole,Nat.cast_id]
    exact Finset.card_le_univ _

def pack (x : (Bool × β) × α) := (x.1.1,x.1.2,x.2)

omit [Fintype α] in
lemma pack_inj : Function.Injective (pack (α := α) (β := β)) := by
  rintro ⟨⟨s,i⟩,a⟩ ⟨⟨r,j⟩,b⟩ h
  simpa [pack,and_assoc] using h

def part (S : Bool × β → Finset α) (s : Bool) (i : β) := S (s,i)

omit [Fintype α] in
lemma copies_split [Fintype β] (S : Bool × β → Finset α) (e : α × α) :
    copies S e = copies (part S true) e + copies (part S false) e := by
  unfold copies
  rw [Fintype.sum_prod_type,Fintype.sum_bool]
  rfl

omit [Fintype α] in
lemma copies_zero [Fintype β] {S : β → Finset α} {e : α × α}
    (h : ∀ i, e ∉ (S i).offDiag) : copies S e = 0 := by
  simp [copies,h]

lemma double {v : α × α → ℕ} (h : Achievable v) {e : α × α}
    (he : e.1 ≠ e.2) :
    Achievable (fun a => if a = e then 2*v a else v a) := by
  obtain ⟨β,inst,P,T,t,hβ,hx,hed,hc⟩ := h
  obtain ⟨R,hi,hr,hf,hn⟩ := Split.duplicate hx (hed e he).1
  refine ⟨Bool × β,inferInstance,R ∘ pack,T,t,by simpa using hβ,hi.comp pack_inj,?_,?_⟩
  · intro a ha
    refine ⟨(hed a ha).1,?_⟩
    rintro ⟨s,i⟩
    exact edge_map pack_inj (hr _ _ _ (hed a ha).1 ((hed a ha).2 i) s)
  intro S hfree
  have hh (s : Bool) : Free P T (part S s) := by
    intro q hq hall
    let q' : Quad ((Bool × β) × α) := fun j => ((s,(q j).1),(q j).2)
    exact hfree q' (facet_map pack_inj (hf q hq s)) hall
  have hside : copies (part S true) e = 0 ∨ copies (part S false) e = 0 := by
    by_cases hl : ∀ i, e ∉ (part S false i).offDiag
    · exact .inr (copies_zero hl)
    push Not at hl
    obtain ⟨i,hsi⟩ := hl
    apply Or.inl
    apply copies_zero
    intro j hsj
    let q : Quad ((Bool × β) × α) :=
      ![((false,i),e.1),((false,i),e.2),((true,j),e.1),((true,j),e.2)]
    have hhq : Facet R T (pack ∘ q) := by
      have heq : pack ∘ q = Split.four (i,e.1) (i,e.2) (j,e.1) (j,e.2) := by
        funext l
        fin_cases l <;> rfl
      rw [heq]
      exact hn _ _ _ _ ((hed e he).2 i) ((hed e he).2 j)
    apply hfree q (facet_map pack_inj hhq)
    obtain ⟨h₁,h₂,_⟩ := Finset.mem_offDiag.mp hsi
    obtain ⟨h₃,h₄,_⟩ := Finset.mem_offDiag.mp hsj
    intro l
    fin_cases l <;> assumption
  intro a
  rw [copies_split,Fintype.card_prod,Fintype.card_bool]
  by_cases ha : a = e
  · simp only [ite_eq_left ha]
    subst a
    rcases hside with h₀ | h₀
    · rw [h₀,zero_add,mul_assoc]
      exact Nat.mul_le_mul_left 2 (hc _ (hh false) _)
    · rw [h₀,add_zero,mul_assoc]
      exact Nat.mul_le_mul_left 2 (hc _ (hh true) _)
  · simp only [ite_eq_right ha]
    rw [mul_add,two_mul]
    exact add_le_add (hc _ (hh true) _) (hc _ (hh false) _)

lemma amplify {v : α × α → ℕ} (h : Achievable v) {e : α × α} (he : e.1 ≠ e.2)
    (r : ℕ) : Achievable (fun a => if a = e then 2^r*v a else v a) := by
  induction r with
  | zero => simpa using h
  | succ r ih =>
    convert double ih he using 1
    funext a
    by_cases ha : a = e
    · simp [ha,pow_succ]; ring
    · simp [ha]

lemma amplify_all {P : α → Site} (h : Alphabet P) (r : ℕ) (s : Finset (α × α))
    (hs : ∀ e ∈ s, e.1 ≠ e.2) :
    Achievable (fun a => if a ∈ s then 2^r else 1) := by
  induction s using Finset.induction_on with
  | empty => simpa using first h
  | @insert e s he ih =>
    have h₀ := ih (fun i hi => hs i (Finset.mem_insert_of_mem hi))
    convert amplify h₀ (hs e (Finset.mem_insert_self _ _)) r using 1
    funext a
    by_cases ha : a = e
    · simp [ha,he]
    · simp [ha]

variable [Fintype β]

lemma incidence_sum (S : β → Finset α) :
    ∑ e, copies S e = ∑ i, (S i).offDiag.card := by
  unfold copies
  rw [Finset.sum_comm]
  refine Finset.sum_congr rfl fun i _ => ?_
  rw [Finset.sum_boole,Nat.cast_id]
  congr 1
  ext
  simp

lemma count_le {S : β → Finset α} (h : ∀ e : α × α,
    (if e ∈ (Finset.univ : Finset α).offDiag then 2^(Fintype.card α)^2 else 1) *
       copies S e ≤ Fintype.card β) :
    ∑ i, (S i).card ≤ 2 * Fintype.card β := by
  let k := (Fintype.card α)^2
  have hs (e : α × α) : 2^k * copies S e ≤ Fintype.card β := by
    by_cases he : e.1 = e.2
    · have hz : copies S e = 0 :=
        copies_zero (fun i hh => (Finset.mem_offDiag.mp hh).2.2 he)
      simp [hz]
    · simpa [Finset.mem_offDiag,he,k] using h e
  have hsum : ∑ i, (S i).offDiag.card ≤ Fintype.card β := by
    rw [← incidence_sum]
    apply Nat.le_of_mul_le_mul_left _ (show 0 < (2:ℕ)^k by positivity)
    rw [Finset.mul_sum]
    apply (Finset.sum_le_sum (fun e _ => hs e)).trans
    simp only [Finset.sum_const,Finset.card_univ,Fintype.card_prod,smul_eq_mul]
    exact Nat.mul_le_mul_right _ (by
      rw [← sq]
      exact (Nat.lt_two_pow_self (n := k)).le)
  have hh (i : β) : (S i).card ≤ 1 + (S i).offDiag.card := by
    rw [Finset.offDiag_card]
    have aux : 2*(S i).card ≤ (S i).card*(S i).card + 1 := by
      cases (S i).card with
      | zero => simp
      | succ n => nlinarith
    omega
  apply (Finset.sum_le_sum (fun i _ => hh i)).trans
  rw [Finset.sum_add_distrib,Finset.sum_const,Finset.card_univ,smul_eq_mul,mul_one,two_mul]
  exact Nat.add_le_add_left hsum _

def sections (s : Finset (β × α)) (i : β) := Finset.univ.filter (fun a => (i,a) ∈ s)

lemma card_sections (s : Finset (β × α)) :
    ∑ i, (sections s i).card = s.card := by
  have he : ∑ z : β × α, (if z ∈ s then 1 else (0 : ℕ)) = s.card := by simp
  rw [Fintype.sum_prod_type] at he
  simpa only [sections,Finset.card_filter] using he

def Forces (p : ι → Pt) (d : ℕ) [Fintype ι] : Prop :=
  ∀ S : Finset ι, Fintype.card ι < d * S.card →
    ∃ q : Quad ι, Delaunay p q ∧ ∀ j, q j ∈ S

/-- For every positive d there is a nonempty finite sample in three
dimensions in which every subset larger than a 1/d share contains a
tetrahedron with a strictly empty circumsphere in the original sample. -/
theorem arbitrarily_small_independence (d : ℕ) (hd : 0 < d) :
    ∃ (ι : Type) (_ : Fintype ι) (p : ι → Pt), 0 < Fintype.card ι ∧
      Function.Injective p ∧ Forces p d := by
  obtain ⟨α,inst,P,hk,hP⟩ := alphabet (2*d)
  have h := amplify_all hP ((Fintype.card α)^2) (Finset.univ : Finset α).offDiag
    (fun _ he => (Finset.mem_offDiag.mp he).2.2)
  obtain ⟨β,inst',R,T,_,hβ,hx,_,hc⟩ := h
  obtain ⟨p,hinj,hface⟩ := realize (T := T) hx
  refine ⟨β × α,inferInstance,p,?_,hinj,?_⟩
  · rw [Fintype.card_prod,hk]; positivity
  intro S hS
  by_contra hn
  have hf : Free R T (sections S) := by
    intro q hq h₀
    exact hn ⟨q,hface q hq,fun j => (Finset.mem_filter.mp (h₀ j)).2⟩
  have hs := count_le (hc _ hf)
  rw [card_sections] at hs
  apply (not_le_of_gt hS)
  rw [Fintype.card_prod,hk]
  exact (Nat.mul_le_mul_left d hs).trans_eq (by ring)

end
end EpsNets3D.Branch
