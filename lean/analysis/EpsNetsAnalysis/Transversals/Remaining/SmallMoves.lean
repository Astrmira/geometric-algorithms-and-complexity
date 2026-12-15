module

public import EpsNetsAnalysis.Transversals.Remaining.PeelCount

@[expose] public section
namespace EpsNets3D.Transversals.Stars
open Finset
open scoped Classical
noncomputable section

variable {α : Type} [DecidableEq α] {U K V : Finset α} {t : ℕ}

-- 递推生成短表，规模有界，不先生成幂集。
def menus (U : Finset α) : ℕ → Finset (Finset α)
  | 0 => {∅}
  | t+1 => insert ∅ (U.biUnion fun a => (menus U t).image (insert a))

theorem menu_spec : K ∈ menus U t ↔ K ⊆ U ∧ K.card ≤ t := by
  induction t generalizing K with
  | zero => simp [menus]; rintro rfl; exact empty_subset _
  | succ t ih =>
    rw [menus,mem_insert,mem_biUnion]
    constructor
    · rintro (rfl|⟨a,ma,h⟩)
      · simp
      obtain ⟨X,hX,rfl⟩ := mem_image.mp h
      have r := ih.mp hX
      exact ⟨insert_subset ma r.1,(card_insert_le _ _).trans (Nat.succ_le_succ r.2)⟩
    rintro ⟨m,l⟩
    rcases K.eq_empty_or_nonempty with r|⟨a,ma⟩
    · exact .inl r
    refine .inr ⟨a,m ma,mem_image.mpr ⟨K.erase a,ih.mpr ⟨(erase_subset _ _).trans m,?_⟩,
      insert_erase ma⟩⟩
    have e := card_erase_add_one ma
    omega

theorem menu_size (U : Finset α) (t : ℕ) : (menus U t).card ≤ (U.card+1)^t := by
  induction t with
  | zero => simp [menus]
  | succ t ih =>
    rw [menus,pow_succ,mul_comm,add_mul,one_mul]
    refine (card_insert_le _ _).trans (Nat.add_le_add ?_ (by exact Nat.one_le_pow _ _ (by omega)))
    exact card_biUnion_le_card_mul _ _ _ (fun _ _ => card_image_le.trans ih)

def moves (U : Finset α) (t : ℕ) (ok : Finset α → Prop) (K : Finset α) :=
  ((menus K t ×ˢ menus U t).image fun p => (K \ p.1) ∪ p.2).filter
    fun V => K.card < V.card ∧ ok V

theorem moves_size (t : ℕ) (ok : Finset α → Prop) (h : K ⊆ U) :
    (moves U t ok K).card ≤ (U.card+1)^t * (U.card+1)^t := by
  apply le_trans (card_filter_le _ _) (card_image_le.trans ?_)
  rw [card_product]
  exact Nat.mul_le_mul ((menu_size _ _).trans
    (Nat.pow_le_pow_left (Nat.succ_le_succ (card_le_card h)) t)) (menu_size _ _)

variable {ok : Finset α → Prop}

theorem moves_good (sub : K ⊆ U) (m : V ∈ moves U t ok K) :
    V ⊆ U ∧ K.card < V.card ∧ ok V := by
  refine ⟨?_,(mem_filter.mp m).2⟩
  obtain ⟨⟨X,Y⟩,hr,rfl⟩ := mem_image.mp (mem_filter.mp m).1
  exact union_subset (sdiff_subset.trans sub) (menu_spec.mp (mem_product.mp hr).2).1

def run (U : Finset α) (t : ℕ) (ok : Finset α → Prop) (K : Finset α) : ℕ → Finset α
  | 0 => K
  | n+1 =>
    if h : (moves U t ok K).Nonempty then run U t ok h.choose n else K

structure Stable (U : Finset α) (t : ℕ) (ok : Finset α → Prop) (K : Finset α) : Prop where
  sub : K ⊆ U
  valid : ok K
  stop : ¬(moves U t ok K).Nonempty

theorem finish {n : ℕ} (sub : K ⊆ U) (h : ok K) (s : U.card ≤ n+K.card) :
    Stable U t ok (run U t ok K n) := by
  induction n generalizing K with
  | zero =>
    refine ⟨sub,h,?_⟩
    rintro ⟨V,m⟩
    have r := moves_good sub m
    have a := card_le_card r.1
    have b := r.2.1
    omega
  | succ n ih =>
    rw [run]
    split
    next g =>
      have r := moves_good sub g.choose_spec
      have a := r.2.1
      exact ih r.1 r.2.2 (by omega)
    next g => exact ⟨sub,h,g⟩

theorem termination (U : Finset α) (t : ℕ) (h : ok ∅) :
    Stable U t ok (run U t ok ∅ U.card) :=
  finish (empty_subset _) h (by simp)

end
end EpsNets3D.Transversals.Stars
