module

public import EpsNetsAnalysis.Transversals.Remaining.Signature

@[expose] public section
namespace EpsNets3D.Transversals.Ternary
open Finset

def raw (r : ℕ) :=
  let d := List.finRange 3
  d.flatMap fun x => d.flatMap fun y => d.flatMap fun z =>
  d.flatMap fun u => d.flatMap fun v => d.flatMap fun w =>
  d.flatMap fun s => d.flatMap fun t =>
  if step s 0 + step u x + step y v + step w z + step t 0 = r
  then [key x y z u v w s t] else []

def squeeze : List ℕ → List ℕ
  | [] => []
  | [a] => [a]
  | a::b::t => if a = b then squeeze (b::t) else a::squeeze (b::t)

theorem squeeze_mem (m : ℕ) (l : List ℕ) : m ∈ squeeze l ↔ m ∈ l := by
  induction l using squeeze.induct with
  | case1 => simp [squeeze]
  | case2 a => simp [squeeze]
  | case3 a l ih => rw [squeeze,ite_eq_left rfl,ih]; simp
  | case4 a b l h ih => rw [squeeze,ite_eq_right h]; simp only [List.mem_cons,ih]

-- 归并直接按计数器递归，零步回退到拼接。任意计数器都保持成员关系。
def blend : ℕ → List ℕ → List ℕ → List ℕ
  | 0, l, r => l ++ r
  | _+1, [], r => r
  | _+1, a::l, [] => a::l
  | k+1, a::l, b::r =>
    if a ≤ b then a :: blend k l (b::r) else b :: blend k (a::l) r

theorem blend_mem (m : ℕ) (k : ℕ) (l r : List ℕ) :
    m ∈ blend k l r ↔ m ∈ l ∨ m ∈ r := by
  induction k generalizing l r with
  | zero => simp [blend]
  | succ k ih =>
    cases l with
    | nil => simp [blend]
    | cons a l =>
      cases r with
      | nil => simp [blend]
      | cons b r =>
        rw [blend]
        split <;> simp only [List.mem_cons,ih] <;> tauto

def divide : ℕ → List ℕ → List ℕ
  | 0, l => l
  | k+1, l =>
    let c := l.length / 2
    if c = 0 then l else
      blend l.length (divide k (l.take c)) (divide k (l.drop c))

theorem divide_mem (m k : ℕ) (l : List ℕ) :
    m ∈ divide k l ↔ m ∈ l := by
  induction k generalizing l with
  | zero => rfl
  | succ k ih =>
    rw [divide]
    split
    · rfl
    · rw [blend_mem,ih,ih,← List.mem_append,List.take_append_drop]

def sorted (r : ℕ) := squeeze (divide 12 (raw r))

open scoped Classical

noncomputable def family (r : ℕ) : Finset (Finset Label) :=
  (univ.filter fun q => (trace q).card = r).image trace

theorem fam (T : Finset Label) (r : ℕ) :
    T ∈ family r ↔ T.card = r ∧ ∃ q, trace q = T := by
  simp only [family,mem_image,mem_filter,mem_univ,true_and]
  exact ⟨fun ⟨q,m,e⟩ => ⟨e ▸ m,q,e⟩,fun ⟨m,q,e⟩ => ⟨q,e.symm ▸ m,e⟩⟩

set_option maxRecDepth 8192
set_option maxHeartbeats 1500000
theorem sigs (r : ℕ) : (sorted r).toFinset = (family r).image stamp := by
  ext m
  rw [List.mem_toFinset,sorted,squeeze_mem,divide_mem]
  simp only [raw,List.mem_flatMap,List.mem_finRange,true_and,mem_image]
  constructor
  · rintro ⟨x,y,z,u,v,w,s,t,h⟩
    split at h
    · rename_i l
      have hq := (count x y z u v w s t).trans l
      exact ⟨trace (queryOf x y z u v w s t),(fam _ r).mpr ⟨hq,queryOf x y z u v w s t,rfl⟩,(key_eq x y z u v w s t).symm.trans (List.mem_singleton.mp h).symm⟩
    · contradiction
  · rintro ⟨T,h,rfl⟩
    obtain ⟨a,q,rfl⟩ := (fam T r).mp h
    obtain ⟨x,y,z,u,v,w,s,t,rfl⟩ := every_query q
    refine ⟨x,y,z,u,v,w,s,t,?_⟩
    rw [← count x y z u v w s t,ite_eq_left a,List.mem_singleton,key_eq]

theorem size_of_list {r k : ℕ}
    (h : (sorted r).IsChain (· < ·) ∧ (sorted r).length = k) :
    (family r).card = k := by
  rw [← card_image_of_injective _ injective,← sigs,
    List.toFinset_card_of_nodup h.1.pairwise.nodup,h.2]

end EpsNets3D.Transversals.Ternary
